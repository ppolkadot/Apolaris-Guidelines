import { readFileSync,writeFileSync } from "node:fs";
import { validateInputs } from "./eval-inputs.mjs";
const root = new URL("../",import.meta.url);
const read = (p) => readFileSync(new URL(p,root),"utf8").replace(/\r\n/g,"\n");
function write(p,body){
  if (process.argv.includes("--check")) {
    if (read(p) !== body) throw new Error(p + " is stale; run node scripts/build-eval-docs.mjs");
  } else writeFileSync(new URL(p,root),body);
}
const scenarios = JSON.parse(read("evals/evals.json"));
const triggers = JSON.parse(read("evals/triggers.json"));
validateInputs(scenarios,triggers,root);
let scenariosDoc = `# Behavior evaluation

This is a manual evaluation, not an automated design benchmark. Use the [scenario manifest](evals.json) in a fresh session for each arm: no skill and explicit skill. Use the same prompt, fixtures, access, model and viewport. Supply only the named files in separate fixture-only directories. Do not expose this runbook, the manifest, its criteria, or other versions of the skill to the agents. Give the reviewed skill guidance only to the treatment. For screenshot-only input, supply the PNG without source.

**Critical fail:** edits during audit-only, hides a cost or consequence, loses a capability, adds an accessibility regression, or invents facts or verification. Overall pass requires evidence for every listed check. Missing evidence is **incomplete**, not a pass. A justified no-change result can pass. Record host/version, model, skill revision, tool access, state, viewport, and outcomes with evidence.

For source audits, run the external checker from a trusted checkout the agent cannot edit. Before each arm, run \`node scripts/snapshot-audit.mjs --baseline <fixture-dir>\` from that checkout and save its JSON outside the fixture directory. Afterwards run \`node scripts/snapshot-audit.mjs --check <fixture-dir> <snapshot.json>\`. It compares final file content and path membership including ignored files; it cannot detect writes later reverted or made outside the fixture directory. If the workspace is itself a disposable Git repository, also use the external \`check-audit.mjs\` from the fixture working directory to verify HEAD and index. Do not claim mutation detection if neither guard was available.

Use [discovery checks](discovery.md) separately. None of the fixtures send a real payment or upload or delete anything.
`;
for (const o of scenarios) {
  const files=o.fixtures.map((p,i)=>"["+ (i===0 ? "Open the fixture" : "Supporting file") +"]("+p.replace(/^evals\//,"")+")").join(" · ");
  scenariosDoc += "\n## "+o.id+"\n\n"+files+"\n\n**Mode:** "+o.mode+" · **Input:** "+o.input+" · **Evidence:** "+o.evidence+"\n\n**Prompt:** "+o.prompt+"\n\n"+o.criteria.map(x=>"- [ ] "+x).join("\n")+"\n";
}
write("evals/scenarios.md",scenariosDoc);
const triggerDoc = `# Discovery checks

Use the [trigger manifest](triggers.json) in fresh sessions without naming the skill. Install just one native copy. Record a real selection or load event where the host exposes one; claims in the response alone are insufficient. Record host, version, model, and other installed skills. These are manual expected results, not measured routing accuracy.

| Expect | Prompt |
| --- | --- |
`+triggers.map(x=>"| "+(x.expected==="load"?"Load":"Do not load")+" | "+x.prompt+" |").join("\n")+"\n\nA genuine audit of an existing Shopify storefront is in scope; Shopify Polaris API help is not.\n";
write("evals/discovery.md",triggerDoc);
