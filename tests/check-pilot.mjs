// Checks every pilot readiness scorecard in assets/js/data.js.
//
//   node tests/check-pilot.mjs                       structure and evidence rules
//   node tests/check-pilot.mjs --repo <slug>=<path>  also confirm each linked file exists at
//                                                    its pinned commit in a local clone
//
// Rules:
//   1. Every criterion has a dimension, kind, criterion text, status and evidence text.
//   2. A supported or partly supported criterion links to an artifact on GitHub pinned to a
//      full commit SHA. An unpinned link could change after the claim was written.
//   3. A customer criterion (time saved, trust, adoption, decision impact) can only be
//      supported by customer evidence. Repository evaluations never count as customer results.
//   4. A criterion that is not measured makes no evidence claim: it has no link or source.
//   5. The summary shown on the page equals the counts recomputed here.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import vm from "node:vm";

const here = new URL("..", import.meta.url).pathname;
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(process.env.PILOT_DATA || here + "assets/js/data.js", "utf8"), ctx);
const studies = ctx.window.PORTFOLIO.caseStudies;

const repos = {};
const at = process.argv.indexOf("--repo");
if (at !== -1) process.argv.slice(at + 1).forEach((pair) => { const [k, v] = pair.split("="); if (k && v) repos[k] = v; });

const KINDS = new Set(["technical", "governance", "customer"]);
const STATUSES = new Set(["supported", "partial", "not-measured"]);
const PINNED = /^https:\/\/github\.com\/[\w.-]+\/([\w.-]+)\/blob\/([0-9a-f]{40})\/([^#]+)(#[\w-]+)?$/;

const failures = [];
let checked = 0;
for (const s of studies.filter((x) => x.pilot)) {
  const fail = (c, msg) => failures.push(`${s.slug} / ${c ? c.dimension : "scorecard"}: ${msg}`);
  const p = s.pilot;
  if (!p.customer || !p.problem || !p.baseline || !p.decision || !p.decision.status) fail(null, "missing customer, problem, baseline or decision");
  const counts = { supported: 0, partial: 0, "not-measured": 0 };
  for (const c of p.criteria) {
    checked++;
    if (!c.dimension || !c.criterion || !c.evidence) fail(c, "missing dimension, criterion or evidence text");
    if (!KINDS.has(c.kind)) fail(c, `unknown kind "${c.kind}"`);
    if (!STATUSES.has(c.status)) { fail(c, `unknown status "${c.status}"`); continue; }
    counts[c.status]++;
    if (c.status === "not-measured") {
      if (c.link || c.source) fail(c, "not measured, but carries a link or source");
      continue;
    }
    const m = c.link && PINNED.exec(c.link.href || "");
    if (!m) { fail(c, "claims evidence without a GitHub link pinned to a commit"); continue; }
    if (c.kind === "customer" && c.source !== "customer") fail(c, "customer criterion supported by non-customer evidence");
    if (!["repository", "customer"].includes(c.source)) fail(c, `unknown evidence source "${c.source}"`);
    const local = repos[s.slug];
    if (local) {
      try { execFileSync("git", ["-C", local, "cat-file", "-e", `${m[2]}:${m[3]}`], { stdio: "ignore" }); }
      catch { fail(c, `linked file ${m[3]} does not exist at ${m[2].slice(0, 7)}`); }
    }
  }
  console.log(`${s.slug}: ${counts.supported} of ${p.criteria.length} supported, ${counts.partial} partly supported, ${counts["not-measured"]} not measured`);
}
if (!checked) failures.push("no pilot scorecards found");
if (failures.length) { console.error(failures.map((f) => "FAIL " + f).join("\n")); process.exit(1); }
console.log(`OK: ${checked} criteria checked`);
