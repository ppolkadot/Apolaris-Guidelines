import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

export function snapshot(directory) {
  const root = realpathSync(directory);
  const entries = [];
  function visit(path) {
    for (const name of readdirSync(path).sort()) {
      if (path === root && name === ".git") continue;
      const file = join(path,name);
      const key = relative(root,file).split(sep).join("/");
      const stat = lstatSync(file);
      if (stat.isDirectory()) {
        entries.push([key+"/",null]);
        visit(file);
      } else if (stat.isFile()) {
        entries.push([key,createHash("sha256").update(readFileSync(file)).digest("hex")]);
      } else {
        throw new Error("Unsupported path (not a regular file or directory): "+key);
      }
    }
  }
  visit(root);
  return entries;
}
function requireOutside(root, path) {
  const rel = relative(root, path);
  if (!isAbsolute(rel) && rel !== ".." && !rel.startsWith(".."+sep)) {
    throw new Error("Baseline must live outside the fixture checkout.");
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Entrypoint is also importable for tests.
  const args = process.argv.slice(2);
  const [mode, dir, argument, output] = args;
  try {
    const baseline = mode === "--baseline" && (args.length === 2 || args.length === 4 && argument === "--out" && output);
    const check = mode === "--check" && args.length === 3 && argument;
    if (!dir || !(baseline || check)) {
      throw new Error("Usage: node snapshot-audit.mjs --baseline <fixture-dir> [--out <new-snapshot.json>] | --check <fixture-dir> <snapshot.json>");
    }
    const root = realpathSync(dir);
    const after = snapshot(root);
    if (baseline) {
      const json = JSON.stringify(after);
      if (output) {
        const path = join(realpathSync(dirname(output)), basename(output));
        requireOutside(root, path);
        writeFileSync(path, json+"\n", { encoding: "utf8", flag: "wx" });
      } else console.log(json);
    } else {
      const path = realpathSync(argument);
      requireOutside(root, path);
      const raw = readFileSync(path);
      const bom = raw.length >= 2 ? raw.readUInt16BE(0) : 0;
      const body = bom === 0xfffe ? raw.subarray(2).toString("utf16le")
        : bom === 0xfeff ? Buffer.from(raw.subarray(2)).swap16().toString("utf16le")
        : raw.toString("utf8").replace(/^\uFEFF/, "");
      const saved = JSON.parse(body);
      if (JSON.stringify(saved)!==JSON.stringify(after)) throw new Error("Final fixture tree differs from baseline.");
      console.log("Audit snapshot passed: fixture tree unchanged.");
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
