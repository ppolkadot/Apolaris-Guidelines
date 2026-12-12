import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,writeFileSync,readFileSync,rmSync,mkdirSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
import {snapshot} from "../scripts/snapshot-audit.mjs";
import {validateInputs} from "../scripts/eval-inputs.mjs";

test("snapshot detects ignored or hidden file changes as well as tracked edits",()=>{
  const root=mkdtempSync(join(tmpdir(),"apolaris-snapshot-"));
  const fixture=join(root,"fixture");
  const before=join(root,"before.json");
  const cli=fileURLToPath(new URL("../scripts/snapshot-audit.mjs",import.meta.url));
  const run=(...args)=>spawnSync(process.execPath,[cli,...args],{encoding:"utf8"});
  try{
    mkdirSync(fixture);
    writeFileSync(join(fixture,"index.html"),"original");
    writeFileSync(join(fixture,".gitignore"),".ignored\n");
    const initial=run("--baseline",fixture);
    assert.equal(initial.status,0,initial.stderr);
    assert.deepEqual(JSON.parse(initial.stdout),snapshot(fixture));
    writeFileSync(before,initial.stdout);
    assert.equal(run("--check",fixture,before).status,0);
    writeFileSync(join(fixture,".ignored"),"audit wrote an ignored file");
    assert.equal(run("--check",fixture,before).status,1);
  }finally{rmSync(root,{recursive:true,force:true});}
});
test("invalid outcomes, duplicated prompts and mixed screenshot inputs fail closed",()=>{
  const root=new URL("../",import.meta.url);
  const load=p=>JSON.parse(readFileSync(new URL(p,root),"utf8"));
  const cases=load("evals/evals.json"), triggers=load("evals/triggers.json");
  validateInputs(cases,triggers,root);
  for (const invalid of [undefined, null, 123]) {
    const entries=structuredClone(cases);
    entries[0].id=invalid;
    assert.throws(()=>validateInputs(entries,triggers,root),/invalid or duplicate scenario id/);
  }
  const bad=structuredClone(triggers);
  bad[0].expected="maybe";
  assert.throws(()=>validateInputs(cases,bad,root),/invalid trigger outcome/);
  bad[0].expected=triggers[0].expected;
  bad[0].prompt=triggers[1].prompt.toUpperCase()+" ";
  assert.throws(()=>validateInputs(cases,bad,root),/duplicate trigger prompt/);
  const mixed=structuredClone(cases);
  mixed.find(x=>x.input==="screenshot").fixtures.push("evals/fixtures/async-upload.html");
  assert.throws(()=>validateInputs(mixed,triggers,root),/PNG-only/);
});
