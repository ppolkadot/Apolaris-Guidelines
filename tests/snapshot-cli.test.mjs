import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

test("snapshot CLI reads BOM-marked baselines and rejects surplus operands", () => {
  const cli = fileURLToPath(new URL("../scripts/snapshot-audit.mjs", import.meta.url));
  const temp = mkdtempSync(join(tmpdir(), "apolaris-cli-"));
  try {
    const fixture = join(temp, "fixture");
    const saved = join(temp, "saved.json");
    mkdirSync(fixture);
    writeFileSync(join(fixture, "日本語.txt"), "synthetic");
    const stdout = execFileSync(process.execPath, [cli, "--baseline", fixture], { encoding: "utf8" });
    assert.ok(stdout.includes("\u65e5\u672c\u8a9e.txt"));
    const le = Buffer.from("\uFEFF" + stdout, "utf16le");
    for (const bytes of [
      Buffer.from(stdout),
      Buffer.from("\uFEFF" + stdout),
      le,
      Buffer.from(le).swap16(),
    ]) {
      writeFileSync(saved, bytes);
      execFileSync(process.execPath, [cli, "--check", fixture, saved]);
    }
    for (const [args, reason] of [
      [["--baseline", fixture, ""], /Usage:/],
      [["--check", fixture, saved, "unexpected"], /Usage:/],
      [["--check", fixture], /Usage:/],
    ]) {
      const run = spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
      assert.equal(run.status, 1);
      assert.match(run.stderr, reason);
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test("direct UTF-8 output preserves Unicode and stays outside the fixture", () => {
  const cli = fileURLToPath(new URL("../scripts/snapshot-audit.mjs", import.meta.url));
  const temp = mkdtempSync(join(tmpdir(), "apolaris-output-"));
  const fixture = join(temp, "fixture");
  const name = "\u65e5\u672c\u8a9e.txt";
  const saved = join(temp, "saved.json");
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
  try {
    mkdirSync(fixture);
    writeFileSync(join(fixture, name), "synthetic");
    const inside = run("--baseline", fixture, "--out", join(fixture, "new.json"));
    assert.equal(inside.status, 1);
    assert.match(inside.stderr, /outside the fixture checkout/);
    const direct = run("--baseline", fixture, "--out", saved);
    assert.equal(direct.status, 0, direct.stderr);
    const snapshot = readFileSync(saved, "utf8");
    assert.equal(JSON.parse(snapshot)[0][0], name);
    assert.equal(run("--check", fixture, saved).status, 0);
    assert.match(run("--baseline", fixture, "--out", saved).stderr, /EEXIST/);
    assert.equal(readFileSync(saved, "utf8"), snapshot);
    writeFileSync(join(fixture, name), "changed");
    assert.match(run("--check", fixture, saved).stderr, /differs from baseline/);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
