import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { verifySkill } from "../scripts/verify-skill.mjs";

const repo = new URL("../", import.meta.url);
const base = "skills/apolaris-guidelines/";
const read = (path) => readFileSync(new URL(path, repo), "utf8");

test("installable skill is self-contained and versioned", () => {
  verifySkill(fileURLToPath(new URL(base,repo)));
  const {version} = JSON.parse(read("package.json"));
  assert.ok(read(base+"SKILL.md").includes('  version: "'+version+'"'));
});

test("repository documentation links resolve", () => {
  for (const path of ["README.md","COMPATIBILITY.md","CHANGELOG.md","evals/scenarios.md","evals/discovery.md"]) {
    const contents=read(path);
    assert.doesNotMatch(contents,/[?&](?:utm_[a-z_]+|bqrl|avpt)=/i);
    for (const [,target] of contents.matchAll(/\[[^\]\r\n]+\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|#)/.test(target)) continue;
      const dest=posix.normalize(posix.join(posix.dirname(path),target.split("#")[0]));
      assert.ok(!dest.startsWith("../")&&!dest.startsWith("/"),target);
      assert.ok(existsSync(new URL(dest,repo)),path+": "+target);
    }
  }
});

test("portable prompt and eval documentation regenerate without drift", () => {
  for(const script of ["scripts/build-portable.mjs","scripts/build-eval-docs.mjs"]){
    execFileSync(process.execPath,[fileURLToPath(new URL(script,repo)),"--check"]);
  }
  assert.doesNotMatch(read("PORTABLE-PROMPT.md"),/\]\(references\//);
});

test("scenarios disambiguate hard failures and untested behavior", () => {
  assert.match(read("evals/scenarios.md"), /Critical fail.*audit-only/);
  assert.match(read("evals/scenarios.md"), /manual evaluation, not an automated/);
  assert.match(read("evals/discovery.md"), /Do not load.*Shopify Polaris/);
});
