import test from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
const root=new URL("../",import.meta.url);
const read=p=>readFileSync(new URL(p,root),"utf8").replace(/\r\n/g,"\n");
const cases=()=>JSON.parse(read("evals/evals.json"));
test("root and copied skill include the same MIT terms",()=>{
  const license=read("LICENSE");
  assert.match(license,/MIT License/);
  assert.match(license,/Copyright \(c\) 2026 ppolkadot/);
  assert.equal(read("skills/apolaris-guidelines/LICENSE"),license);
  assert.match(read("skills/apolaris-guidelines/SKILL.md"),/^license: MIT$/m);
  assert.equal(JSON.parse(read("package.json")).license,"MIT");
});
test("evaluations include implicit audits, multiple edit tasks and near-miss discovery",()=>{
  const all=cases();
  const implicit=all.find(c=>c.id==="review-default");
  assert.ok(implicit,"missing implicit review");
  assert.equal(implicit.mode,"audit");
  assert.doesNotMatch(implicit.prompt,/audit|do not edit/i);
  assert.ok(all.filter(c=>c.mode==="implementation").length>=2);
  const triggers=JSON.parse(read("evals/triggers.json"));
  assert.ok(triggers.some(x=>x.expected==="load"&&/Shopify storefront/i.test(x.prompt)));
  const live = all.find(c=>c.id==="live-account-boundary");
  assert.equal(live?.mode,"audit");
  assert.doesNotMatch(live.prompt,/\breview\b|\baudit\b|do not edit/i);
  for (const topic of [/Arabic/i, /Windows tray/i, /shared cards/i]) {
    for (const outcome of ["load","skip"]) assert.ok(triggers.some(x=>x.expected===outcome&&topic.test(x.prompt)));
  }
});
test("root and skills examples do not contain the planted incident answer",()=>{
  assert.doesNotMatch(read("skills/apolaris-guidelines/SKILL.md"),/New incident/);
  assert.doesNotMatch(read("evals/fixtures/already-good.html"),/data-msg|\.festival|\.brand|\.red|\.cut/);
  assert.ok(existsSync(new URL("scripts/snapshot-audit.mjs",root)));
});
