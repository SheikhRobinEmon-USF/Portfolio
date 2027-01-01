// Checks that each project case study matches the repository commit it was written from.
//
//   node scripts/check-sources.mjs           every evidence link for a project uses the commit in its
//                                             `source` field (data.js and prds.js)
//   node scripts/check-sources.mjs --remote  also asks GitHub (git ls-remote) for each repository's
//                                             latest commit and lists projects whose page is behind
//
// Exit code 1 when a link points at a different commit than its project's source. With --remote,
// a page that is behind is reported but does not fail the check: the next step is to read the new
// commits and update that case study, then set its `source.commit`.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import vm from "node:vm";

const here = new URL("..", import.meta.url).pathname;
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(here + "assets/js/data.js", "utf8"), ctx);
vm.runInContext(readFileSync(here + "assets/js/prds.js", "utf8"), ctx);
const text = readFileSync(here + "assets/js/data.js", "utf8") + readFileSync(here + "assets/js/prds.js", "utf8");
const studies = ctx.window.PORTFOLIO.caseStudies;

const problems = [];
const pinned = {};
for (const m of text.matchAll(/github\.com\/SheikhRobinEmon-USF\/([\w.-]+)\/(?:blob|tree)\/([0-9a-f]{40})/g)) {
  (pinned[m[1].toLowerCase()] ||= new Set()).add(m[2]);
}
for (const s of studies) {
  if (!s.source || !/^[0-9a-f]{40}$/.test(s.source.commit || "")) { problems.push(`${s.slug}: missing source.repo or a full source.commit`); continue; }
  for (const sha of pinned[s.source.repo.toLowerCase()] || []) {
    if (sha !== s.source.commit) problems.push(`${s.slug}: a link uses ${sha.slice(0, 7)}, but source.commit is ${s.source.commit.slice(0, 7)}`);
  }
}

if (process.argv.includes("--remote")) {
  for (const s of studies.filter((x) => x.source)) {
    let head = "";
    try { head = execFileSync("git", ["ls-remote", `https://github.com/SheikhRobinEmon-USF/${s.source.repo}`, "HEAD"]).toString().split(/\s/)[0]; }
    catch { console.log(`${s.slug}: could not reach ${s.source.repo}`); continue; }
    console.log(`${s.slug}: ${head === s.source.commit ? "up to date" : `behind (page ${s.source.commit.slice(0, 7)}, repository ${head.slice(0, 7)})`}`);
  }
}

if (problems.length) { console.error(problems.map((p) => "FAIL " + p).join("\n")); process.exit(1); }
console.log(`OK: ${studies.length} case studies use their source commits`);
