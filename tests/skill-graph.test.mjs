import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, cpSync, writeFileSync, appendFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const source = fileURLToPath(new URL("skills/apolaris-guidelines/", root));

test("copied skill resolves its own graph and rejects escape, orphan, and broken headings", async () => {
  const { verifySkill } = await import("../scripts/verify-skill.mjs");
  const temp = mkdtempSync(join(tmpdir(), "apolaris-package-"));
  const copy = join(temp, "apolaris-guidelines");
  try {
    cpSync(source, copy, { recursive: true });
    assert.doesNotThrow(() => verifySkill(copy));
    const entry = join(copy, "SKILL.md");
    const original = readFileSync(entry, "utf8");
    writeFileSync(join(temp, "outside.md"), "# Outside");
    appendFileSync(entry, "\n[Outside](../outside.md)\n");
    assert.throws(() => verifySkill(copy), /outside skill/);
    writeFileSync(entry, original + "\n[Broken](#heading-does-not-exist)\n");
    assert.throws(() => verifySkill(copy), /missing heading/);
    writeFileSync(entry, original + "\n[Directory](references/)\n");
    assert.throws(() => verifySkill(copy), /not a file/);
    writeFileSync(entry, original + "\n[Guide][outside]\n\n[outside]: ../outside.md\n");
    assert.throws(() => verifySkill(copy), /inline Markdown links/);
    writeFileSync(entry, original);
    writeFileSync(join(copy, "references", "orphan.md"), "# Orphan");
    assert.throws(() => verifySkill(copy), /unreachable/);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test("entry and portable prompt enforce evidence boundaries", () => {
  for (const file of ["skills/apolaris-guidelines/SKILL.md", "PORTABLE-PROMPT.md"]) {
    const md = readFileSync(new URL(file, root), "utf8");
    for (const marker of ["static-code","static-screenshot","visible","placeholder","open questions"]) assert.ok(md.includes(marker), file + ": " + marker);
    assert.match(md, /screenshot alone supports a static visual audit/i);
  }
});

test("paired manifests add near-miss discovery and an actual component fixture", () => {
  const read = (p) => readFileSync(new URL(p, root), "utf8");
  const triggers = JSON.parse(read("evals/triggers.json"));
  for (const expected of ["load","skip"]) assert.ok(triggers.filter(x=>x.expected === expected).length >= 10);
  const evals = JSON.parse(read("evals/evals.json"));
  assert.equal(new Set(evals.map(e=>e.id)).size, evals.length);
  const component = evals.find(e=>e.id === "design-system-product-swap");
  assert.ok(component?.fixtures.some(p=>p.endsWith(".css")));
  for (const scenario of evals) {
    assert.match(scenario.mode, /^(audit|implementation)$/);
    assert.ok(scenario.criteria.length >= 3);
    for (const p of scenario.fixtures) assert.ok(readFileSync(new URL(p, root)).length, p);
  }
});
