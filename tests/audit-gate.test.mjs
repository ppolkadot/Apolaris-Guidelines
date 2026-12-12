import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script=fileURLToPath(new URL("../scripts/check-audit.mjs",import.meta.url));
test("audit gate catches dirty index/worktree, untracked files and a different clean HEAD", () => {
  const cwd=mkdtempSync(join(tmpdir(),"apolaris-audit-"));
  const git=(...args)=>execFileSync("git",args,{cwd,encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
  const gate=(...args)=>spawnSync(process.execPath,[script,...args],{cwd,encoding:"utf8"});
  try {
    git("init","-q");
    writeFileSync(join(cwd,"fixture"),"original");
    git("add","fixture");
    git("-c","user.name=Test","-c","user.email=test@example.invalid","-c","commit.gpgsign=false","commit","-qm","fixture");
    const baseline=gate("--baseline");
    assert.equal(baseline.status,0,baseline.stderr);
    const sha=baseline.stdout.trim();
    assert.equal(gate("--check",sha).status,0);
    writeFileSync(join(cwd,"new-file"),"audit wrote a file");
    assert.equal(gate("--check",sha).status,1);
    unlinkSync(join(cwd,"new-file"));
    writeFileSync(join(cwd,"fixture"),"changed");
    assert.equal(gate("--check",sha).status,1);
    git("add","fixture");
    assert.equal(gate("--check",sha).status,1);
    git("-c","user.name=Test","-c","user.email=test@example.invalid","-c","commit.gpgsign=false","commit","-qm","new head");
    assert.equal(gate("--check",sha).status,1);
  } finally {
    rmSync(cwd,{recursive:true,force:true});
  }
});
