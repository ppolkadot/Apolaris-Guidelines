import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("public quick start names the copyable package and concrete host entry points",()=>{
  const start=read("INSTALL.md");
  const version=/^  version: "([^"]+)"/m.exec(read("skills/apolaris-guidelines/SKILL.md"))[1];
  assert.ok(start.includes("/refs/tags/v"+version+".zip"));
  for(const host of [".agents",".claude",".gemini",".github"])assert.ok(start.includes(host+"/skills/apolaris-guidelines/"),host);
  assert.match(start,/references\//);
  assert.match(start,/PORTABLE-PROMPT\.md/);
  assert.match(read("README.md"),/\]\(INSTALL\.md\)/);
});
test("safe live checks and evidence limits carry through to paste-only use",()=>{
  for(const path of ["skills/apolaris-guidelines/SKILL.md","PORTABLE-PROMPT.md"]){
    const md=read(path);
    assert.match(md,/synthetic data or a sandbox/);
    assert.match(md,/stop before payment, submission, deletion/);
    assert.match(md,/Redact sensitive evidence/);
  }
  const platforms=read("skills/apolaris-guidelines/references/platform-playbook.md");
  for(const name of ["Native mobile","Desktop","Data tables","Shared component library"])assert.ok(platforms.includes(name));
});
