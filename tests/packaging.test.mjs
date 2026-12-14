import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { posix } from "node:path";
import { fileURLToPath } from "node:url";
import { verifySkill } from "../scripts/verify-skill.mjs";

const repo = new URL("../", import.meta.url);
const base = "skills/apolaris-guidelines/";
const read = (path) => readFileSync(new URL(path, repo), "utf8").replace(/\r\n/g, "\n");

test("installable skill is self-contained and versioned", () => {
  verifySkill(fileURLToPath(new URL(base,repo)));
  assert.match(read(base+"SKILL.md"),/^  version: "\d+\.\d+\.\d+"$/m);
});

test("repository documentation links resolve", () => {
  const markdown = (dir) => readdirSync(new URL(dir, repo), { withFileTypes: true })
    .flatMap((e) => e.isDirectory() ? markdown(dir+e.name+"/") : e.name.endsWith(".md") ? [dir+e.name] : []);
  // REVIEW.md can be a private, local review; it is not part of the package.
  const rootDocs = readdirSync(repo, { withFileTypes: true })
    .filter((e) => e.isFile() && /\.md$/i.test(e.name) && e.name.toLowerCase() !== "review.md")
    .map((e) => e.name);
  for (const path of [...rootDocs, ...markdown("docs/"), ...markdown("evals/")]) {
    const contents=read(path);
    assert.doesNotMatch(contents,/[?&](?:utm_[a-z_]+|bqrl|avpt)=/i);
    for (const [,target] of contents.matchAll(/\[[^\]\r\n]+\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|#)/.test(target)) continue;
      const dest=posix.normalize(posix.join(posix.dirname(path),target.split("#")[0]));
      assert.ok(!dest.startsWith("../")&&!dest.startsWith("/"),target);
      assert.ok(statSync(new URL(dest,repo), { throwIfNoEntry: false })?.isFile(),path+": "+target);
    }
  }
});

test("portable prompt and eval documentation regenerate without drift", () => {
  for(const script of ["scripts/build-portable.mjs","scripts/build-eval-docs.mjs"]){
    execFileSync(process.execPath,[fileURLToPath(new URL(script,repo)),"--check"]);
  }
  assert.doesNotMatch(read("PORTABLE-PROMPT.md"),/\]\(references\//);
});

test("released version agrees with the skill, changelog and install pins", () => {
  const version = JSON.parse(read("package.json")).version;
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(/^  version: "([^"]+)"$/m.exec(read(base+"SKILL.md"))?.[1], version);
  assert.equal(/^## (\d+\.\d+\.\d+)$/m.exec(read("CHANGELOG.md"))?.[1], version);
  const install = read("INSTALL.md");
  assert.deepEqual([...install.matchAll(/\/archive\/refs\/tags\/v([\d.]+)\.zip/g)].map(m => m[1]), [version]);
  assert.deepEqual([...install.matchAll(/(?:--version|-Version) ([\d.]+)/g)].map(m => m[1]), [version, version]);
});
