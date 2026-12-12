import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";

const repo = new URL("../", import.meta.url);
const base = "skills/apolaris-guidelines/";
const skill = base + "SKILL.md";
const read = (path) => readFileSync(new URL(path, repo), "utf8");

test("metadata matches the folder, declares version and stays compact", () => {
  const md = read(skill);
  assert.match(md, /^---\r?\nname: apolaris-guidelines\r?\ndescription: [^\r\n]{20,1024}\r?\nmetadata:\r?\n  version: "\d+\.\d+\.\d+"\r?\n---\r?\n/);
  assert.ok(md.split(/\r?\n/).length <= 125);
});

test("local documentation links are safe and resolve", () => {
  const refs = readdirSync(new URL(base + "references/", repo)).map(name => base + "references/" + name);
  for (const path of ["README.md", "COMPATIBILITY.md", "CHANGELOG.md", skill, "evals/scenarios.md", "evals/discovery.md", ...refs]) {
    for (const [, target] of read(path).matchAll(/\[[^\]\r\n]+\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|#)/.test(target)) continue;
      const dest = posix.normalize(posix.join(posix.dirname(path), target.split("#")[0]));
      assert.ok(!dest.startsWith("../") && !dest.startsWith("/"), target);
      assert.ok(existsSync(new URL(dest, repo)), path + ": " + target);
    }
  }
});

test("portable prompt regenerates from the canonical skill without drift", () => {
  execFileSync(process.execPath, [fileURLToPath(new URL("scripts/build-portable.mjs", repo)), "--check"]);
  assert.doesNotMatch(read("PORTABLE-PROMPT.md"), /\]\(references\//);
});

test("scenarios disambiguate hard failures and untested behavior", () => {
  assert.match(read("evals/scenarios.md"), /Critical fail.*audit-only/);
  assert.match(read("evals/scenarios.md"), /manual evaluation, not an automated/);
  assert.match(read("evals/discovery.md"), /Do not load.*Shopify Polaris/);
});
