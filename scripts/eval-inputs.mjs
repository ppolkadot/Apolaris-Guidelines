import assert from "node:assert/strict";
import {lstatSync,readFileSync} from "node:fs";
const checkText = (s) => typeof s==="string" && s.trim().length>0;
const normalized = (s) => s.trim().replace(/\s+/g," ").toLowerCase();
export function validateInputs(scenarios,triggers,root) {
  for (const [kind,list] of [["scenario",scenarios],["trigger",triggers]]) {
    assert.ok(Array.isArray(list)&&list.length,kind+" list is empty");
    const ids=new Set(), prompts=new Set();
    for (const e of list) {
      assert.ok(typeof e.id==="string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)&&!ids.has(e.id),"invalid or duplicate "+kind+" id");
      assert.ok(checkText(e.prompt)&&!prompts.has(normalized(e.prompt)),"empty or duplicate "+kind+" prompt");
      ids.add(e.id); prompts.add(normalized(e.prompt));
      if (kind==="trigger") {
        assert.ok(["load","skip"].includes(e.expected),"invalid trigger outcome");
        continue;
      }
      assert.ok(["audit","implementation"].includes(e.mode)&&checkText(e.evidence),"invalid mode or evidence");
      assert.ok(["source","screenshot"].includes(e.input),"invalid input type");
      assert.ok(Array.isArray(e.criteria)&&e.criteria.length>=3&&e.criteria.every(checkText),"missing checks");
      assert.equal(new Set(e.criteria.map(normalized)).size,e.criteria.length,"duplicate checks");
      assert.ok(Array.isArray(e.fixtures)&&e.fixtures.length&&new Set(e.fixtures).size===e.fixtures.length,"invalid fixtures");
      for (const file of e.fixtures) {
        assert.match(file,/^evals\/fixtures\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:html|css|txt|json|png|xaml)$/);
        const path = new URL(file,root);
        assert.ok(lstatSync(path).isFile(),"fixture must be a regular file: "+file);
      }
      if(e.input==="screenshot"){
        assert.ok(e.mode==="audit"&&e.fixtures.length===1&&e.fixtures[0].endsWith(".png"),"screenshot arm is PNG-only audit");
        assert.ok(readFileSync(new URL(e.fixtures[0],root)).subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),"invalid PNG signature");
      } else assert.ok(e.fixtures.some(x=>/\.(html|xaml)$/.test(x)),"missing source fixture");
    }
  }
}
