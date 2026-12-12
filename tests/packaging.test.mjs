import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
const repo = new URL("../", import.meta.url);
const skill = "skills/polaris-guidelines/SKILL.md";
const read = (p) => readFileSync(new URL(p, repo), "utf8");
test("skill has discoverable metadata and a compact entry point", () => {
  assert.ok(existsSync(fileURLToPath(new URL(skill, repo))), "Polaris skill entry point is missing");
  const md = read(skill);
  assert.match(md, /^---\r?\nname: polaris-guidelines\r?\ndescription: Use when [^\r\n]{20,500}\r?\n---\r?\n/);
  assert.ok(md.split(/\r?\n/).length <= 125, "link longer guidance instead of bloating the entry point");
});
test("local documentation links stay in the repository and resolve", () => {
  for (const path of ["README.md", skill, "evals/scenarios.md", "skills/polaris-guidelines/references/field-guide.md", "skills/polaris-guidelines/references/polish-patterns.md"]) {
    for (const [, target] of read(path).matchAll(/\[[^\]\r\n]+\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|#)/.test(target)) continue;
      const dest = posix.normalize(posix.join(posix.dirname(path), target.split("#")[0]));
      assert.ok(!dest.startsWith("../") && !dest.startsWith("/"), target);
      assert.ok(existsSync(fileURLToPath(new URL(dest, repo))), `${path}: ${target}`);
    }
  }
});
test("scenario suite covers essential information, recovery, and deliberate character", () => {
  const scenarios = read("evals/scenarios.md");
  for (const id of ["incident-dashboard", "mobile-checkout", "culture-landing", "async-upload", "trade-controls"]) {
    assert.match(scenarios, new RegExp(id));
  }
  assert.match(scenarios, /Critical fail/i);
  assert.match(scenarios, /not an automated/i);
});
test("polish reference remains discoverable without bloating the core skill", () => {
  const reference = "skills/polaris-guidelines/references/polish-patterns.md";
  assert.match(read(skill), /\(references\/polish-patterns\.md\)/);
  assert.match(read(reference), /typography/i);
  for (const id of ["layout-shift-localization", "honest-product-story"]) {
    assert.ok(read("evals/scenarios.md").includes(id), id);
  }
});