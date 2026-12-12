import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { isAbsolute, join, relative, sep } from "node:path";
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
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Entrypoint is also importable for tests.
  const [mode, dir, before] = process.argv.slice(2);
  try {
    if (!dir || !(mode === "--baseline" && !before || mode === "--check" && before)) {
      throw new Error("Usage: node snapshot-audit.mjs --baseline <fixture-dir> | --check <fixture-dir> <snapshot.json>");
    }
    const after = snapshot(dir);
    if (mode === "--baseline") console.log(JSON.stringify(after));
    else {
      const rel = relative(realpathSync(dir),realpathSync(before));
      const outside = isAbsolute(rel) || rel === ".." || rel.startsWith(".."+sep);
      if (!outside) throw new Error("Baseline must live outside the fixture checkout.");
      const saved = JSON.parse(readFileSync(before,"utf8").replace(/^\uFEFF/,""));
      if (JSON.stringify(saved)!==JSON.stringify(after)) throw new Error("Final fixture tree differs from baseline.");
      console.log("Audit snapshot passed: fixture tree unchanged.");
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
