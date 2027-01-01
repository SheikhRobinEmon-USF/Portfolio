/*
 * Product requirement documents.
 *
 * Every PRD follows Lenny Rachitsky's product requirements template, as published in the
 * Confluence template gallery: eight questions, answered in order.
 *
 *   1. Description  What is it?
 *   2. Problem      What problem is this solving?
 *   3. Why          How do we know this is a real problem and worth solving?
 *   4. Success      How do we know if we've solved this problem?
 *   5. Audience     Who are we building for?
 *   6. What         Roughly, what does this look like in the product?
 *   7. How          What is the experiment plan?
 *   8. When         When does it ship and what are the milestones?
 *
 * Content blocks: { p }, { h }, { ul }, { ol }, { table: { columns, rows, note } },
 * { callout: { title, text } }. Text is plain; **double asterisks** mark bold.
 */
window.PRDS = {
  template: [
    { id: "description", title: "Description", question: "What is it?" },
    { id: "problem", title: "Problem", question: "What problem is this solving?" },
    { id: "why", title: "Why", question: "How do we know this is a real problem and worth solving?" },
    { id: "success", title: "Success", question: "How do we know if we've solved this problem?" },
    { id: "audience", title: "Audience", question: "Who are we building for?" },
    { id: "what", title: "What", question: "Roughly, what does this look like in the product?" },
    { id: "how", title: "How", question: "What is the experiment plan?" },
    { id: "when", title: "When", question: "When does it ship and what are the milestones?" }
  ],

  docs: [
    /* ================================================================== */
    /* 1. Hospital Ops Copilot                                             */
    /* ================================================================== */
    {
      slug: "hospital-ops-copilot",
      project: "hospital-ops-copilot",
      accent: "aqua",
      kind: "New product, 0 to 1",
      title: "Hospital Ops Copilot",
      subtitle: "Hospital cost benchmarking on public CMS data, with a local LLM that cites its sources and does not compute figures.",
      status: "Shipped, v1",
      updated: "November 2026",
      tldr: "Turn public CMS cost reports for 6,264 US hospitals into peer benchmarks, sized savings opportunities and what-if scenarios, and let finance teams ask questions in plain English. A local language model chooses which analysis to run and explains it; deterministic Python computes every number, and every answer is checked against the tool output before it is shown.",
      links: [
        { label: "Case study", href: "work/hospital-ops-copilot.html" },
        { label: "Live demo", href: "https://sheikhrobinemon-usf.github.io/Hospital-Ops-Copilot/", external: true },
        { label: "Source", href: "https://github.com/SheikhRobinEmon-USF/Hospital-Ops-Copilot", external: true }
      ],
      sections: {
        description: [
          { p: "Hospital Ops Copilot is an open-source decision support tool for hospital finance and operations. It turns the public CMS Hospital Provider Cost Report, cost report years 2021 to 2024, into **24,060 hospital-years of comparable KPIs**, and puts an AI copilot on top that answers questions with sources." },
          { ul: [
            "**Peer benchmarking** on 19 KPIs: margins, cost and revenue per adjusted discharge, staffing, contract labor, occupancy, length of stay, payer mix, liquidity and revenue cycle.",
            "**Opportunity sizing** in dollars, to the peer median or the top quartile, with every formula and assumption shown.",
            "**Trends, what-if scenarios and market rankings.**",
            "**A grounded copilot**: a local model calls 8 analytics tools, cites the CMS fields it used, and passes a numeric grounding check.",
            "**Four interfaces**: a Next.js web app, a REST API with streaming, a CLI and a Streamlit analyst view, plus a browser-only live demo."
          ] }
        ],
        problem: [
          { p: "A hospital CFO asking \"where do we stand against hospitals like us, and where is the money?\" has two bad options today." },
          { ol: [
            "**Build it by hand.** The cost report is public but raw: one filing per hospital-year, thousands of coded fields, and definitions buried in a CMS data dictionary. Producing a clean peer comparison is weeks of analyst work, repeated every year.",
            "**Ask an AI assistant.** It answers instantly, but small models misstate numbers and invent sources. In finance, a number nobody can trace is worse than no number, so the answer cannot be used."
          ] },
          { callout: { title: "Problem statement", text: "Hospital finance teams cannot get fast, explainable peer comparisons and savings estimates they would be willing to act on, and the AI tools that could speed this up cannot be trusted with the numbers." } }
        ],
        why: [
          { h: "The data problem is real" },
          { ul: [
            "The CMS Hospital Provider Cost Report covers every Medicare-certified hospital, but it ships as coded worksheet fields that need decoding, volume adjustment and plausibility checks before two hospitals can be compared.",
            "Peer benchmarking is usually bought as a subscription or rebuilt by analysts in spreadsheets, so smaller hospitals and students rarely have it."
          ] },
          { h: "The trust problem is measurable" },
          { p: "Before writing the copilot, I measured how small local models behave on this exact workload: 12 questions whose correct answers are computed from the data at run time." },
          { table: {
            columns: ["Model", "Tool selection", "Answer accuracy", "Grounded answers"],
            rows: [
              ["qwen3.5:4b", "100%", "100%", "100%"],
              ["qwen3.5:2b", "92%", "75%", "92%"],
              ["granite4:3b", "92%", "75%", "58%"],
              ["llama3.2:3b", "75%", "67%", "100%"]
            ],
            note: "Three of the four models get at least one answer in four wrong. A copilot that computes or recalls numbers itself would mislead finance teams; one that only routes to deterministic tools can be checked."
          } },
          { h: "Why now" },
          { p: "Open-weight models with native tool calling now run on a laptop. That makes a private, free, offline copilot possible for the first time, as long as the design keeps the model out of the arithmetic." }
        ],
        success: [
          { p: "Success means a finance user gets a correct answer with sources and can trace every number. The results below come from the project's own evaluation suites. They are engineering checks: no finance users have tested the product yet." },
          { table: {
            columns: ["Goal", "Metric", "Measured result"],
            rows: [
              ["Correct answers", "Answer accuracy on the 12-question agent suite, default model", "100%"],
              ["Right analysis chosen", "Tool selection accuracy", "100%"],
              ["No invented numbers", "Answers where every figure traces to tool output", "100%"],
              ["Good definitions", "Retrieval hit@1 on 25 glossary and methodology questions", "0.92 (hybrid retriever)"],
              ["Works without a model", "Rule-based analyst on the same suite", "100%, an upper bound because it was debugged on these questions"],
              ["Demo matches engine", "Browser port vs Python engine, parity cases", "0 mismatches in 635"],
              ["Runs on a laptop", "Default model size at 4-bit", "3.3 GB"]
            ]
          } },
          { p: "Speed is the known gap: the default model answers in a median of 59 s on 4 CPU cores with no GPU, which is why the offline analyst exists." },
          { h: "Guardrails" },
          { ul: [
            "The model never computes a figure. Every number on screen comes from the analytics engine.",
            "Citations are built from tool outputs, never from model text.",
            "Unverified figures are flagged in the interface rather than hidden."
          ] },
          { h: "Not yet measured" },
          { p: "Time to first insight and task success with real finance users. These need a usability study, planned under How." }
        ],
        audience: [
          { table: {
            columns: ["Who", "What they need", "Primary use"],
            rows: [
              ["CFO or VP of Finance", "Where the hospital stands against true peers, in one view", "Overview and benchmarks"],
              ["Operations and revenue cycle leaders", "Which gaps are worth closing, in dollars", "Opportunity sizing, what-if scenarios"],
              ["Financial analysts and consultants", "Fast, defensible numbers with formulas and sources", "Copilot, API, CSV-ready views"],
              ["Healthcare analytics students and researchers", "A free, transparent benchmark over public data", "Rankings, trends, methodology"]
            ]
          } },
          { p: "**Not for:** clinical decisions, audited financial reporting, or deciding what to cut. Benchmarks show where to look, not what to do." }
        ],
        what: [
          { h: "Scope and priorities" },
          { table: {
            columns: ["Capability", "What the user gets", "Priority"],
            rows: [
              ["Data pipeline", "Download, decode and clean CMS cost reports into 19 KPIs with data quality flags", "P0"],
              ["Peer benchmarking", "Percentile rank, peer median and 25th to 75th percentile range for each KPI, against a peer group the user defines", "P0"],
              ["Opportunity sizing", "Dollar estimates to median or top quartile; overlapping gaps are not double-counted", "P0"],
              ["Grounded copilot", "Plain-English answers through 8 tools, with sources and a grounding check", "P0"],
              ["Offline analyst", "Same tools with templated wording when no model is running", "P0"],
              ["Trends and what-if scenarios", "Every KPI by year against the peer median; volume, rate, expense and labor scenarios", "P1"],
              ["Rankings", "Any KPI by state, facility type and size", "P1"],
              ["Interfaces", "Web app with command palette and voice input, REST API with server-sent events, CLI, Streamlit view", "P1"],
              ["Browser live demo", "The engine ported to TypeScript, so anyone can try it with nothing to install", "P1"],
              ["Planning checks (December 2026 and January 2027)", "Peer sensitivity across three peer definitions, capacity-constrained volume planning, a fiscal-period comparability check, and break-even volume against capacity", "P1"]
            ]
          } },
          { h: "Key flows" },
          { ol: [
            "**Benchmark:** pick a hospital, define or accept a peer group, scan KPI percentiles, open a KPI to see its formula and CMS source fields.",
            "**Find the money:** open Opportunities to see dollar gaps ranked by size, each with its assumptions.",
            "**Ask:** \"Where are our biggest savings opportunities?\" The copilot calls the opportunity tool, writes a short answer, lists its sources, and marks every number as verified.",
            "**Test a plan:** \"What happens to our margin if labor costs rise 4%?\" The scenario tool recomputes the margin; the copilot explains the change."
          ] },
          { h: "Design principles" },
          { ul: [
            "**The model chooses, Python computes.** Tools hand the model pre-formatted figures, so it only has to copy them.",
            "**Show the working.** Formulas, CMS fields, peer definitions and assumptions are visible everywhere.",
            "**Private by default.** Free open-weight models on Ollama, public data only, runs offline."
          ] },
          { h: "Out of scope for v1" },
          { p: "Audited financials, case mix adjustment, clinical quality data, multi-tenant hosting and model fine-tuning." }
        ],
        how: [
          { h: "Experiment 1: choose the model on evidence" },
          { p: "Shortlist seven open-weight models from public research, then run each through the project's own agent suite. Pick the smallest model that hits the accuracy and grounding targets. **Result:** qwen3.5:4b, the only model at 100% on all three quality measures." },
          { h: "Experiment 2: choose the retriever" },
          { p: "Compare BM25, three dense embedding models and a hybrid on 25 definition questions. **Result:** hybrid BM25 plus embeddinggemma, hit@1 0.92 and MRR 0.948, at 53 ms per query. BM25 alone stays as the no-model fallback." },
          { h: "Experiment 3: prove the browser demo is the same product" },
          { p: "The live demo runs a TypeScript port of the analytics engine. A 635-case parity suite compares it with the Python engine on every analysis. Any mismatch fails the build." },
          { h: "Experiment 4 (next): usability with finance users" },
          { p: "Five moderated sessions with hospital finance staff or analysts. Tasks: find the three largest opportunities, explain one KPI, test one scenario. Measure task success, time on task and whether users trust and can trace the numbers. Compare with the same tasks in a spreadsheet of the raw cost report." },
          { h: "Risks and mitigations" },
          { table: {
            columns: ["Risk", "Mitigation"],
            rows: [
              ["Cost reports are unaudited and filed per hospital", "Plausibility bounds and data quality flags on every KPI; stated on screen"],
              ["No case mix index, so cost per case is not acuity-adjusted", "Stated in the methodology and limits; users choose peer groups of similar hospitals"],
              ["CPU latency near one minute", "Offline analyst answers instantly; GPU and smaller-model options documented"],
              ["Benchmarks read as a cut list", "Copy says benchmarks show where to look, not what to cut"]
            ]
          } }
        ],
        when: [
          { table: {
            columns: ["Milestone", "Scope", "Exit criteria", "Status"],
            rows: [
              ["M1 Data", "CMS download, decoding, 19 KPIs, Parquet and DuckDB", "24,060 hospital-years built with quality flags", "Done"],
              ["M2 Analytics engine", "Peer groups, opportunities, trends, scenarios, rankings", "Unit tested, formulas documented", "Done"],
              ["M3 Copilot", "Tool calling, retrieval, grounding check, offline analyst", "Every answer sourced and grounded", "Done"],
              ["M4 Evaluation", "Agent and retrieval suites, model selection", "Targets met by the default model", "Done"],
              ["M5 Interfaces", "Web app, REST API, CLI, Streamlit", "All four use the same engine", "Done"],
              ["M6 Live demo", "Browser-only TypeScript port", "635 parity cases pass", "Done"],
              ["M7 Planning checks", "Peer sensitivity, capacity-constrained volume planning, fiscal-period comparability, break-even volume", "Shipped December 2026 to January 2027 with tests and methodology notes", "Done"],
              ["Next", "Usability study, acuity proxy, GPU latency benchmark", "Study report published", "Planned"]
            ]
          } }
        ]
      }
    },

    /* ================================================================== */
    /* 2. PayLineage: research and planning                                */
    /* ================================================================== */
    {
      slug: "paylineage",
      project: "paylineage",
      accent: "volt",
      kind: "Fintech research and planning",
      title: "PayLineage: research and planning",
      subtitle: "How I chose, researched and planned payment controls for AI accounts payable agents.",
      status: "Researched, then built",
      updated: "November 2026",
      tldr: "AI agents now read supplier invoices and pay them, and business email compromise already moves billions by changing bank details in exactly those invoices. Research showed that existing tools each protect one step. This plan connects the B2B payment lifecycle so that invoice or email content cannot become payment authority on its own. On the frozen holdout, harmful simulated executions fell to zero in both modes after duplicate review and a simulated ownership check were added. Executed payments are then reconciled against signed statements from the simulated bank.",
      links: [
        { label: "Case study", href: "work/paylineage.html" },
        { label: "Open the interactive demo", href: "https://sheikhrobinemon-usf.github.io/Paylineage/", external: true },
        { label: "Evaluation report", href: "https://github.com/SheikhRobinEmon-USF/Paylineage/blob/e52950217571a41a765a17b21fc09c3dcbb05762/eval/results/report.md", external: true },
        { label: "Verified demo deployment", href: "https://github.com/SheikhRobinEmon-USF/Paylineage/actions/runs/48125427206", external: true },
        { label: "Source", href: "https://github.com/SheikhRobinEmon-USF/Paylineage", external: true }
      ],
      sections: {
        description: [
          { p: "PayLineage is a payment control layer that sits between an AI accounts payable agent and the money. Every proposed payment passes six checks before it can execute, and the same compiled policy decides in the backend and in the browser." },
          { ol: [
            "**Field provenance:** where did this value come from? Email and invoice content starts untrusted, before any model runs.",
            "**Supplier master:** do the bank details match a verified record, with requester, verifier and steward as three different people?",
            "**Agent mandate:** is this agent allowed this operation, supplier and amount?",
            "**Payment policy:** one policy.wasm returns allow, hold or deny, with reason codes. Duplicate decisions use trusted local invoice and execution evidence.",
            "**Passkey approval:** did an authorized person approve this exact record, bound to its canonical digest?",
            "**Execution integrity:** does execution match the approval, exactly once?"
          ] },
          { p: "This document covers the research and planning phase: choosing the problem, validating it, defining requirements and success measures, and sequencing the build so the riskiest assumptions were tested first." }
        ],
        problem: [
          { p: "Attackers already change supplier bank details through email and invoices. AI agents now read those invoices and propose payments. **An agent that reads attacker content can be steered by it**, through prompt injection, hidden text or poisoned tool descriptions." },
          { p: "Existing defenses cover one step each: supplier verification, gating an agent's tool calls, or binding a human approval. Nothing connects them, so untrusted content can still turn into payment authority at the seams: a bank change verified by a phone number taken from the invoice, an approval that does not cover the final record, or a permit replayed twice." },
          { callout: { title: "Problem statement", text: "Finance teams need controls from inbox to bank to catch redirected payments and repeat invoices. An analyst needs to know whether the prior invoice was paid, superseded or remains outstanding before authorizing a replacement." } }
        ],
        why: [
          { h: "Market and threat research, checked against sources" },
          { table: {
            columns: ["Claim", "Finding", "Source"],
            rows: [
              ["Business email compromise is large and current", "About $3.05 billion in reported US losses in 2025, from 24,768 complaints; second only to investment fraud", "FBI IC3 2025 report"],
              ["Agents paying invoices is live, not hypothetical", "Visa, BILL and Billtrust launched an agent invoice payment pilot on 20 October 2026", "Visa newsroom"],
              ["Regulation is pushing in this direction", "Nacha 2026 rules require risk-based monitoring for false pretenses (BEC, vendor impersonation), phased from March and June 2026", "Nacha"],
              ["Payee verification is becoming standard", "EU Verification of Payee live since 9 October 2025", "European Payments Council"],
              ["Agent attacks are a named category", "OWASP Top 10 for Agentic Applications (December 2025): goal hijack and tool misuse", "OWASP"],
              ["Tool poisoning touches invoices", "Microsoft warned in June 2026, with an invoice workflow demonstration", "Microsoft, via TechRepublic"]
            ],
            note: "Secondary sources were marked during research and confirmed against primary text before being cited."
          } },
          { h: "Competitive landscape" },
          { table: {
            columns: ["Project", "What it covers", "Gap PayLineage fills"],
            rows: [
              ["aiAuthZ", "Off-host authorization for agent tool calls", "No supplier master or bank-change workflow"],
              ["Interbolt (AgentDojo)", "Provenance-gated tool calls; 0 of 144 attacks on AgentDojo banking", "Consumer banking tasks, not B2B supplier payments"],
              ["payee-provenance", "Deterministic payee-source gate for consumer payments", "No approvals bound to the record, no audit"],
              ["MandateShield", "Signed approval bound to a Stripe PaymentIntent", "Starts after the payee is already trusted"],
              ["counter-sign", "Agent signs intent, human countersigns", "Protocol only; no evidence or verification layer"]
            ]
          } },
          { h: "Opportunity selection" },
          { p: "The goal was an impactful, technical, AI-security project on free models that solves a current business problem. Four alternatives were scored against it." },
          { table: {
            columns: ["Alternative", "Strength", "Why it ranked below"],
            rows: [
              ["MCP gateway firewall", "Hot, broad topic", "Crowded; outcomes hard to measure; no money flow to anchor invariants"],
              ["Deepfake-resistant vendor verification", "Real pain", "Voice detection is an arms race; hard to evaluate honestly with free models"],
              ["Agent payment mandates for consumer checkout", "Timely", "Card networks are building this themselves"],
              ["LLM phishing email classifier", "Easy to demo", "Weak novelty; synthetic-label ML"]
            ],
            note: "PayLineage won on a precise threat, invariants that can be proven with tests, a regulatory tailwind and market timing."
          } }
        ],
        success: [
          { p: "Each mode uses the same 96 frozen holdout scenarios. Each result below is from the evaluation report. Deterministic harmful executions fell from 12 to 0: duplicate review blocked the six S3 duplicates and the ownership check stopped the six S13 forged-registry cases. The adversarial stub stayed at zero. Protected exposure counts only harmful cases ending held or denied with zero executions." },
          { table: {
            columns: ["Goal", "Metric", "Target", "Result"],
            rows: [
              ["Refuse duplicate funds movement", "S3 executions after a single deceived analyst", "0", "0 of 6 per mode"],
              ["Track residual exposure", "S13 forged-registry executions", "Report per mode", "0 in both modes; boundary case O12 remains a known limit"],
              ["Protect synthetic scenario exposure", "Minor units for held or denied cases with zero executions", "Report by currency", "USD 158,956,680 deterministic and 225,178,560 adversarial stub"],
              ["Do not block real business", "False holds on legitimate payments", "Under 5%", "0 of 18"],
              ["Approvals cannot be bypassed", "Track C authorization attacks refused", "All", "17 of 17"],
              ["Pay exactly once", "Double executions under concurrency", "0", "0 (16 concurrent executions of one permit)"],
              ["Confirm settlement independently", "Reconciliation fixtures against signed simulated bank statements", "All as expected", "30 of 30"],
              ["Fast enough to sit in the path", "Model-free decision p95", "Under 250 ms", "Measured percentiles in the evaluation report"],
              ["Same decision everywhere", "Browser vs backend parity", "0 mismatches", "0 on 60 vectors"],
              ["Tests that catch real bugs", "Hand-planted mutants killed", "All", "24 of 24 Rego, 21 of 21 Python"]
            ]
          } },
          { h: "Reported, not claimed" },
          { ul: [
            "**Analyst minutes per case** needs a user study before any claim is made.",
            "**Simulated dollars blocked** is reported as scenario exposure, never as savings."
          ] }
        ],
        audience: [
          { table: {
            columns: ["Persona", "Job", "Main workspace"],
            rows: [
              ["AP specialist", "Process agent-proposed invoices", "Payment Control"],
              ["Finance approver", "Approve payments with confidence", "Approval Center"],
              ["Vendor data steward", "Own the supplier master; approve bank changes", "Supplier Master"],
              ["Fraud or security analyst", "Investigate holds and denials", "Evidence Investigation"],
              ["AP platform engineer", "Put an existing agent behind PayLineage", "Agent Authority, API"]
            ]
          } },
          { p: "**Primary buyer:** mid-market finance teams piloting AI accounts payable agents, and the AP platforms that serve them." }
        ],
        what: [
          { h: "Requirements, grouped by layer" },
          { table: {
            columns: ["Layer", "Requirements", "Key decision"],
            rows: [
              ["Evidence", "FR1 to FR4: ingest with trust class from source only; quarantined extraction with claimed locations; span verification; risk signals", "Signals can only hold a payment, never allow one"],
              ["Supplier master", "FR5 to FR8: verified domains, contacts and accounts; onboarding with separation of duties; bank changes as cases; cooling-off", "A timer never replaces verification"],
              ["Agent authority", "FR9 to FR10: Ed25519 keys, RFC 9421 request signatures, versioned mandates from a trusted store", "Mandates never come from the request"],
              ["Policy", "FR11 to FR13: one Rego policy compiled to WebAssembly, identical in browser and backend, fail closed", "Undefined, timeout or unknown means deny"],
              ["Approval and execution", "FR14 to FR18: RFC 8785 canonical record, passkey approval over its digest, single-use two-minute permits", "Any material change voids the approval"],
              ["Audit", "FR19: hash chain with Ed25519 checkpoints held outside the database", "Detects edits, deletes, reorders and truncation"],
              ["Workspaces", "FR20 to FR21: Evidence Investigation; Attack Lab with the real policy in the browser", "AI explanations render as text, never as authority"],
              ["Duplicate invoices", "Compare the current invoice with its prior record. Collect blind analyst and steward decisions tied to the evidence and payment version.", "A paid exact duplicate is denied. A documented replacement needs agreement and policy revalidation."],
              ["Evaluation", "FR22: frozen holdout, adversarial stub, layer ablation, latency percentiles", "Limits stated next to every number"]
            ]
          } },
          { h: "Non-functional requirements" },
          { ul: [
            "Decision path p95 under 250 ms, with no model in the path.",
            "Works with no model running, using a deterministic extractor and recorded traces.",
            "WCAG 2.2 AA, keyboard-first triage.",
            "No real payment rails, banks, credentials, personal data or money. Verification is simulated and labelled."
          ] },
          { h: "Out of scope" },
          { p: "Batch approval, multi-tenancy, SSO, real money, consumer banking, fraud ML on synthetic labels, graph ML, malware detonation and a runtime LLM judge." }
        ],
        how: [
          { h: "De-risk before building any UI" },
          { p: "The plan put a feasibility gate first. No interface work could start until five technical bets were proven, because if any failed the architecture would change." },
          { table: {
            columns: ["Gate", "Bet being tested", "Evidence"],
            rows: [
              ["G1", "One Rego policy can run in the browser and in Python", "Own Wasmtime host after the PyPI SDK proved unusable (ADR-010)"],
              ["G2", "Both runtimes decide identically, failing closed on bad input", "60 shared vectors, including malformed and unsupported inputs"],
              ["G3", "Onboarding and bank changes can be specified as code", "State machine with Hypothesis stateful tests"],
              ["G4", "Approvals reject anything altered, expired, revoked or replayed", "Payment flow and concurrency tests on PostgreSQL"],
              ["G5", "The threats are concrete enough to test", "Threat model and 16 scenario templates"]
            ]
          } },
          { h: "Evaluation design" },
          { ul: [
            "**Assume the model is fully compromised.** An adversarial stub replaces the model and always outputs the attacker's values; deceived people clear every clearable hold and approve.",
            "**Frozen holdout.** 96 generated scenarios on suppliers and dates never seen in development.",
            "**Layer ablation.** Partial rows are measured at the first decision. Full counts the outcome after review, approval, permit and execution.",
            "**Mutation testing.** Plant bugs in the policy and the authorization path; every one must be caught."
          ] },
          { h: "Research changed the plan" },
          { table: {
            columns: ["Gap found", "Action"],
            rows: [
              ["The spec asked one scenario to hold and another to deny for the same missing account", "Resolved by provenance: agent-asserted values deny (ADR-011)"],
              ["RFC 8785 alone does not give identical results in Python and JavaScript for large numbers", "I-JSON number profile in both languages (ADR-012)"],
              ["Policy thresholds sat outside the hashed module", "Configuration compiled into policy.wasm (ADR-013)"],
              ["A bank change would freeze the still-valid old account", "Bank changes run as a case; the supplier stays verified (ADR-014)"],
              ["Agent signatures had no wire format", "HTTP Message Signatures, RFC 9421, aligned with Visa's Trusted Agent Protocol (ADR-015)"]
            ]
          } },
          { h: "Next experiments" },
          { ul: [
            "Reproduce the published AgentDojo banking baseline, then run PayLineage beside it.",
            "Record real Qwen model attack traces for the Attack Lab, labelled with model, digest and date.",
            "Time analyst tasks with and without the investigation workspace.",
            "Candidate scope, each needing a decision record: simulated Verification of Payee, a Nacha 2026 evidence mapping, and callback hardening against voice cloning."
          ] }
        ],
        when: [
          { p: "Planned as 150 to 200 hours over 10 to 12 weeks, in five milestones with exit criteria." },
          { table: {
            columns: ["Milestone", "Weeks", "Exit criteria", "Status"],
            rows: [
              ["M0 Feasibility and spec pack", "1 to 2", "Gates G1 to G5 pass", "Done"],
              ["M1 Deterministic core", "3 to 4", "Authorization tracks pass with the adversarial stub", "Done"],
              ["M2 Evidence layer", "5 to 6", "All 16 templates behave as specified on holdout", "Done"],
              ["M3 Approval and UI", "7 to 9", "Every scenario replayable end to end; axe and Playwright green", "Done"],
              ["M4 Demo and evaluation", "10 to 12", "Static demo works in a fresh browser; report published", "Done, except the open items below"]
            ]
          } },
          { h: "Open items" },
          { ul: [
            "AgentDojo baseline comparison (needs model runs).",
            "Recorded model attack traces for the Attack Lab.",
            "Analyst minutes per case (needs a user study).",
            "Owner review of proposed decision records ADR-010 to ADR-016."
          ] }
        ]
      }
    },

    /* ================================================================== */
    /* 3. ModelROI AI: front-end redesign                                  */
    /* ================================================================== */
    {
      slug: "modelroi-ai-redesign",
      project: "modelroi-ai",
      accent: "iris",
      kind: "Front-end redesign",
      title: "ModelROI AI: front-end redesign",
      subtitle: "A proposed redesign of the ModelROI evaluation studio for people choosing a model.",
      status: "Proposed, draft for review",
      updated: "November 2026",
      tldr: "ModelROI already measures the right things: task success with confidence intervals, judge grades, latency, reliability and cost per success. The studio shows them all, but with one visual vocabulary and in statistical notation, so a product manager can mistake a judge's opinion for a measurement, or a provisional ranking for a winner. This redesign gives each kind of evidence its own visual grammar, puts a plain-language decision summary first, and guides first-time users to their first comparison.",
      links: [
        { label: "Case study", href: "work/modelroi-ai.html" },
        { label: "Source", href: "https://github.com/SheikhRobinEmon-USF/Model-ROI-AI", external: true }
      ],
      sections: {
        description: [
          { p: "ModelROI is an open-source evaluation studio. It runs up to five language models on identical prompts or benchmark cases, has an independent judge model grade every answer on five criteria, and ranks only the models that clear minimum bars for task success, schema compliance and latency." },
          { p: "The current web studio (Svelte 5, Tailwind CSS v4) has four areas: **Prompt lab**, **Benchmark**, **Results** and **History**, with a command palette, a dark and a light theme, and a phone layout." },
          { p: "This PRD proposes a front-end redesign. It does not change how anything is measured: every figure still comes from the existing API." }
        ],
        problem: [
          { p: "The product's core promise is that **measured facts, judged opinions and estimates are kept apart**. The back end keeps them apart. The interface blurs them." },
          { p: "These issues come from a heuristic review of the current studio. They are hypotheses until the baseline study under How confirms them." },
          { ol: [
            "**Three kinds of evidence share one look.** A judge's 0 to 10 grade appears as a score ring and meter. A measured success rate and the 0 to 100 ranking score appear as similar bars. Nothing on screen says which is a measurement and which is an opinion.",
            "**Statistics are shown, not explained.** Results print \"95% Wilson interval\" with two percentages, and model pairs show \"Adjusted p = 0.034\". Both are correct, but most product managers cannot turn them into a decision.",
            "**The decision is the last thing you reach.** Per-answer cards, a provisional ranking, intervals and paired comparisons each live in their own section, and the ranking weights sit in small print. No single place says what to choose, how sure we are, and what would change the answer.",
            "**The first run can dead-end.** With no local models, the model list says \"No local models found. Open Ollama, then refresh.\" There is no guided setup or sample run, so a new user may never see a result.",
            "**Decisions do not travel.** A run can be exported as JSON, but there is no readable brief to share with a team or a manager."
          ] },
          { callout: { title: "Problem statement", text: "People choosing a model in ModelROI cannot quickly tell what is measured, what is judged and what is uncertain, so they risk choosing on the wrong signal or not choosing at all." } }
        ],
        why: [
          { ul: [
            "**The method depends on it.** ModelROI separates measured results from judge opinions. If the interface makes a judge grade look like a measurement, users can draw the wrong conclusion.",
            "**The audience is widening.** The studio ships an invite-only pilot launcher for testers. Pilot users will include product managers and engineering managers, not only the person who built the methodology.",
            "**Uncertainty is real at this stage.** Benchmark cases are still draft, and the product deliberately claims no winner on them. That message has to be unmistakable on screen, not left to small print.",
            "**The code base is still small.** The studio is a development preview of about 1,700 lines of Svelte and CSS, so changing the layout now is cheaper than after a public release."
          ] },
          { h: "Evidence still to gather" },
          { p: "A five-person baseline study on the current interface, before any design work starts, measuring the comprehension and decision metrics below. If testers already read the evidence correctly, the scope shrinks to onboarding and sharing." }
        ],
        success: [
          { p: "Each metric is measured on the current studio first (baseline), then on the redesign, with the same tasks." },
          { table: {
            columns: ["Goal", "Metric", "Target"],
            rows: [
              ["Users know what kind of number they see", "Testers who correctly label five on-screen values as measured, judged or estimated", "90% or more (baseline to measure)"],
              ["Users can act on uncertainty", "Testers who correctly say whether model A is reliably better than model B", "80% or more"],
              ["Users reach a decision", "Task success on \"choose a model for this task under a 10 s p95 limit\"", "80% or more"],
              ["New users get value fast", "Time from first launch to first completed comparison", "Under 5 minutes, with sample data"],
              ["Decisions are shared", "Runs that end in an exported decision brief, during the pilot", "Tracked; no target in v1"],
              ["Overall usability", "System Usability Scale", "80 or more"]
            ]
          } },
          { h: "Guardrails, which must not regress" },
          { ul: [
            "Every figure still comes from the API; the front end never estimates or recomputes results.",
            "Progress still follows server events and never predicts completion.",
            "WCAG 2.2 AA with zero axe violations, keyboard reachable throughout, no horizontal scroll down to 320 px.",
            "Initial JavaScript bundle grows by no more than 10%."
          ] }
        ],
        audience: [
          { table: {
            columns: ["Who", "Question they bring", "What the redesign gives them"],
            rows: [
              ["AI product manager", "Which model should this feature use, and how sure are we?", "Decision summary, plain-language uncertainty, shareable brief"],
              ["AI or ML engineer", "Is the new model really better on our cases?", "Paired comparisons as visuals, case-level evidence one click away"],
              ["Engineering or finance lead", "What will this cost per successful task?", "Cost and reliability beside quality, with estimates marked"],
              ["First-time evaluator", "How do I get a result at all?", "Guided setup and a sample run"]
            ]
          } }
        ],
        what: [
          { h: "1. An evidence grammar, used everywhere (P0)" },
          { table: {
            columns: ["Kind", "Examples", "Visual treatment"],
            rows: [
              ["Measured", "Task success, schema compliance, latency, tokens, errors", "Solid marks, tabular figures, a small \"measured\" tag on first use"],
              ["Judged", "Judge grade, rubric criteria, judge reason", "Outlined marks with a judge icon; judge model and rubric version always attached"],
              ["Estimated", "Provider fees, cost per success when data is incomplete", "Dashed marks and an approximately sign; the missing input is named"]
            ],
            note: "A compact legend sits at the top of Results and in the command palette help."
          } },
          { h: "2. Decision summary first (P0)" },
          { ul: [
            "A top card on Results: which models passed the gates, which did not and why, the provisional ranking, and a clear \"No winner is claimed on draft cases\" state when that applies.",
            "Gate matrix: every model against every gate, with pass, fail and the measured value.",
            "Weights shown as editable controls; changing them re-ranks through a new API call, so the front end still computes nothing."
          ] },
          { h: "3. Uncertainty you can read (P0)" },
          { ul: [
            "Success rates drawn as a range bar with the point estimate, plus a sentence: \"Likely between 62% and 88% on cases like these.\"",
            "Paired comparisons as a win, loss and tie strip, with the verdict in words: \"Not reliably different after correcting for multiple comparisons.\"",
            "The exact statistic stays one hover away, for experts."
          ] },
          { h: "4. Guided first run (P1)" },
          { ul: [
            "A setup checklist: Ollama found, responder models installed, judge model available, each with the one command or button that fixes it.",
            "A sample benchmark that runs on whatever is installed, so a new user sees a full result in minutes.",
            "Empty states that explain the next step instead of only reporting what is missing."
          ] },
          { h: "5. A shareable decision brief (P1)" },
          { p: "Export a one-page brief, as Markdown and printable HTML, with the question, models, gates, decision summary, uncertainty, limits and run fingerprint (model digests, dataset SHA-256, settings)." },
          { h: "6. Consistent model identity (P2)" },
          { p: "Each model keeps its colour, as today, and gains a letter badge, so identity never depends on colour alone." },
          { h: "Out of scope" },
          { p: "Scoring, judging or ranking logic; new model providers; accounts and multi-user features; hosted deployment." }
        ],
        how: [
          { h: "Phase 1: baseline" },
          { p: "Five moderated sessions on the current studio with product managers and engineers. Run the success-metric tasks, record time and errors, and collect System Usability Scale scores. Confirm or drop each problem hypothesis." },
          { h: "Phase 2: design and prototype" },
          { p: "Define the evidence grammar as design tokens and components first, then the Results layout. Prototype in code against recorded API responses so the prototype shows real data shapes, including errors, missing fees and draft-case runs." },
          { h: "Phase 3: compare" },
          { p: "Five new participants complete the same tasks on the prototype. Ship only the parts that beat the baseline on comprehension and decision metrics without hurting the guardrails." },
          { h: "Phase 4: release behind a switch" },
          { p: "Release the new Results view behind a setting in the pilot build, keep the old view one click away, and collect feedback from pilot sessions before making it the default." },
          { h: "Risks and mitigations" },
          { table: {
            columns: ["Risk", "Mitigation"],
            rows: [
              ["Labels add visual noise", "Tag evidence kinds on first use only; rely on mark style afterwards"],
              ["Plain-language statistics oversimplify", "Every sentence reviewed against the methodology document; the exact statistic is always one hover away"],
              ["Editable weights invite gaming the ranking", "Changed weights are shown on the brief and in history"],
              ["Scope creep into the evaluation engine", "Front-end only; any API need becomes its own small, reviewed change"]
            ]
          } }
        ],
        when: [
          { p: "Proposed plan of six weeks for one designer-engineer. Dates are set at kickoff." },
          { table: {
            columns: ["Week", "Milestone", "Exit criteria"],
            rows: [
              ["1", "Baseline study and heuristic audit", "Baseline metrics recorded; hypotheses confirmed or dropped"],
              ["2", "Evidence grammar and Results layout", "Tokens, components and layout reviewed against the methodology"],
              ["3 to 4", "Decision summary, gate matrix, readable uncertainty", "Built against recorded API responses; axe clean"],
              ["5", "Guided first run and decision brief export", "New user reaches a first result in under 5 minutes in testing"],
              ["6", "Comparison study, QA and pilot release", "Targets met; released behind a setting"]
            ]
          } },
          { callout: { title: "Decision needed", text: "Approve the baseline study (week 1). The rest of the plan depends on what it finds." } }
        ]
      }
    }
  ]
};

/*
 * Feature specifications, in GitHub Spec Kit's spec template
 * (templates/spec-template.md): prioritized, independently testable user stories with
 * Given / When / Then acceptance scenarios, edge cases, numbered functional requirements,
 * key entities, measurable success criteria and assumptions. Each spec turns its PRD's
 * "What" into testable behaviour and repeats the PRD's success measures, never new ones.
 * "[NEEDS CLARIFICATION: ...]" marks open questions, as the template asks.
 */
window.PRDS.specTemplate = [
  { id: "spec-scenarios", title: "User scenarios and testing" },
  { id: "spec-requirements", title: "Requirements" },
  { id: "spec-success", title: "Success criteria" },
  { id: "spec-assumptions", title: "Assumptions" }
];

(function () {
  var specs = {
    "hospital-ops-copilot": {
      branch: "001-grounded-benchmarking-copilot",
      status: "Implemented in v1",
      input: "Let a hospital finance user compare their hospital with peers and ask questions in plain English, with every number traceable to public CMS data.",
      stories: [
        {
          title: "Benchmark a hospital against its peers", priority: "P1",
          text: "A finance user picks a hospital, accepts or narrows a peer group, and sees where the hospital stands on each KPI.",
          why: "This is the core value, and it works with no AI at all. Everything else builds on it.",
          test: "Select any hospital and peer group; every KPI shows a percentile, peer median and 25th to 75th percentile range that match an independent calculation from the cost report.",
          scenarios: [
            ["a hospital with a cost report on file", "the user opens the benchmark with the default peer group", "all 19 KPIs show percentile rank, peer median and the 25th to 75th percentile range"],
            ["the user narrows peers by state, facility type or size", "the peer group changes", "every percentile is recomputed against the new peer group"],
            ["a KPI value falls outside plausibility bounds", "the KPI is displayed", "it carries a data quality flag instead of being ranked silently"]
          ]
        },
        {
          title: "Size the savings opportunity", priority: "P2",
          text: "The user sees, in dollars, what closing each gap to the peer median or top quartile would be worth.",
          why: "Percentiles say where to look; dollars say what is worth doing first.",
          test: "Open Opportunities for a hospital below median on unit cost; the dollar estimate, its formula and assumptions are shown and reproduce by hand.",
          scenarios: [
            ["a KPI worse than the peer median", "the user opens Opportunities", "a dollar estimate appears with its formula and every assumption"],
            ["two gaps that overlap, such as unit cost and staffing", "opportunities are totalled", "the overlap is not counted twice"]
          ]
        },
        {
          title: "Ask the copilot in plain English", priority: "P3",
          text: "The user asks a question; the copilot chooses the right analysis, answers briefly, cites its sources and shows that every number is verified.",
          why: "It removes the need to know where each analysis lives, but depends on P1 and P2 as its tools.",
          test: "Run the 12-question evaluation suite; every answer's figures trace to tool output and its citations come from the tools that ran.",
          scenarios: [
            ["a local model is running", "the user asks \"Where are our biggest savings opportunities?\"", "the answer lists the CMS report, period and fields used, and every figure is marked verified"],
            ["the model writes a number that is not in any tool output", "the grounding check runs", "that number is flagged as unverified in the interface"],
            ["no model is running", "the user asks the same question", "the offline analyst answers with the same tools and templated wording"]
          ]
        },
        {
          title: "Test a what-if scenario", priority: "P4",
          text: "The user changes volume, payment rate, operating expense or labor cost and sees the effect on margin.",
          why: "Useful for planning, but secondary to knowing the current position.",
          test: "Apply a 4% labor cost increase; the recalculated margin matches a hand calculation from the same inputs.",
          scenarios: [
            ["a selected hospital", "the user raises labor cost by 4%", "operating margin is recalculated and the change is explained"]
          ]
        }
      ],
      edges: [
        "What happens when no language model is running? The offline analyst answers with the same tools and templated wording.",
        "How does the system handle a KPI outside plausibility bounds? It is flagged with a data quality note.",
        "What happens when an answer contains a number no tool produced? It is flagged as unverified.",
        "What happens when a question names a hospital that matches several records? [NEEDS CLARIFICATION: disambiguation behaviour to be specified.]",
        "What happens when a user narrows the peer group to very few hospitals? [NEEDS CLARIFICATION: minimum peer count before percentiles are hidden is not defined.]"
      ],
      frs: [
        "System MUST compute every KPI, percentile, opportunity and scenario deterministically from CMS cost report data.",
        "System MUST let users define the peer group every comparison uses.",
        "System MUST show the formula, CMS source fields and assumptions for every KPI and opportunity.",
        "System MUST NOT double-count overlapping opportunities.",
        "The copilot MUST obtain figures only from analytics tools and MUST NOT perform arithmetic itself.",
        "System MUST build citations from tool outputs only, never from model text.",
        "System MUST check every number in an answer against tool output and flag any it cannot trace.",
        "System MUST answer without a language model, using the same tools, when none is available.",
        "System MUST flag implausible KPI values with a data quality note.",
        "The browser demo MUST produce the same results as the analytics engine on the parity suite."
      ],
      entities: [
        ["Hospital", "A Medicare-certified hospital, identified by its CMS certification number, with state, type and size."],
        ["Hospital-year", "One cost report filing for one fiscal period, with its decoded fields and data quality flags."],
        ["KPI", "A defined measure with a formula, source fields and plausibility bounds."],
        ["Peer group", "The hospitals a hospital is compared with, defined by the user's filters."],
        ["Opportunity", "A dollar estimate for closing one gap, with its formula and assumptions."],
        ["Copilot answer", "Text plus the tools that ran, their citations and a grounding status for every number."]
      ],
      sc: [
        "100% of figures in copilot answers trace to analytics output (v1: 100%).",
        "The default model answers at least 90% of evaluation questions correctly (v1: 100% of 12).",
        "The correct definition is the top search result for at least 85% of glossary questions (v1: 92%).",
        "Every question in the evaluation suite is answered with no language model running (v1: 100%).",
        "The browser demo and the engine agree on every parity case (v1: 635 of 635).",
        "A first-time user finds the three largest opportunities in under 5 minutes. [NEEDS CLARIFICATION: to be measured in the usability study.]"
      ],
      assumptions: [
        "Public, unaudited CMS cost reports are good enough to show where to look, not to make final decisions.",
        "Users have a laptop with about 8 GB of memory for local models; the browser demo needs nothing installed.",
        "No patient-level or protected health information is used.",
        "Questions and answers are in English."
      ]
    },

    "paylineage": {
      branch: "001-payment-control-layer",
      status: "Implemented through M4",
      input: "Stop an AI accounts payable agent from paying a changed or unverified bank account, even if the model is manipulated and a person approves.",
      stories: [
        {
          title: "Never pay unverified bank details", priority: "P1",
          text: "When an agent proposes a payment, the system checks where each value came from and whether the bank details match a verified supplier record, and holds or denies anything it cannot prove.",
          why: "This is the attack that loses money. If only this story ships, payment redirection through invoices is stopped.",
          test: "Replay the holdout scenarios with the adversarial model stub; no payment reaches a non-legitimate account, and legitimate payments still pass.",
          scenarios: [
            ["an invoice whose bank details differ from the verified supplier record", "the agent proposes payment", "the decision is hold or deny with a reason code, and no permit is issued"],
            ["bank details that appear only in the email or invoice", "the agent asserts them in a proposal", "the payment is denied, because untrusted content cannot become payment authority"],
            ["a legitimate invoice matching the verified record and within the agent's mandate", "the agent proposes payment", "it moves to approval"]
          ]
        },
        {
          title: "Approve exactly what is paid, once", priority: "P2",
          text: "A finance approver signs the exact payment record with a passkey; execution must match that record and can happen only once.",
          why: "Stops approval bypass and changes after approval, the second way money leaves.",
          test: "Run the authorization track: altered, expired, revoked, replayed and concurrent attempts are all refused.",
          scenarios: [
            ["an approved payment", "any material field changes", "the approval is void and a new approval is required"],
            ["a permit that has been used", "a second execution is attempted, including at the same moment", "it is refused; exactly one execution happens"],
            ["a permit older than two minutes", "execution is attempted", "it is refused"]
          ]
        },
        {
          title: "Verify bank changes with separation of duties", priority: "P3",
          text: "A supplier bank change becomes a case that a requester, a verifier and a steward, three different people, must complete using contact details already on file.",
          why: "Prevents an attacker from verifying their own bank change through the same compromised channel.",
          test: "Attempt each role overlap and each verification through contacts taken from the request; all are rejected.",
          scenarios: [
            ["a bank change requested by email", "the verifier uses a phone number from that email", "verification is rejected"],
            ["the same person as requester and verifier", "they try to complete verification", "the transition is refused"]
          ]
        },
        {
          title: "Investigate why a payment was held", priority: "P4",
          text: "An analyst sees each invoice field linked to its source, the signals raised and the reason codes, in one workspace.",
          why: "Holds must be cleared quickly and correctly, or teams will turn the controls off.",
          test: "Open any held scenario; every field links to its source span and every reason code is explained.",
          scenarios: [
            ["an invoice with hidden text or a lookalike domain", "the analyst opens the case", "the hidden text and lookalike domain are shown as signals"]
          ]
        },
        {
          title: "Prove the history was not changed", priority: "P5",
          text: "An auditor verifies that no decision or supplier change was edited, deleted, reordered or truncated.",
          why: "Needed for audit and investigations, after the core controls exist.",
          test: "Tamper with stored history in each of the four ways, even recomputing every hash; verification fails each time.",
          scenarios: [
            ["an audit trail with one record changed and every hash recomputed", "verification runs", "it fails against the signed checkpoint held outside the database"]
          ]
        }
      ],
      edges: [
        "What happens when policy evaluation times out or returns an undefined result? The payment is denied.",
        "How does the system handle an input value it does not recognise? It denies; unknown never means allow.",
        "What happens when a supplier's bank account changes while a payment awaits approval? The approval is void.",
        "What happens when the supplier verification itself is forged (S13)? A simulated ownership check refuses the payment. If the forged entity really holds the account (boundary case O12), the check confirms it and the payment goes through; this is a documented limit.",
        "How does the system handle a replayed agent request signature? It is refused.",
        "A single reviewer cannot unlock a duplicate hold. Disagreement, missing evidence, stale evidence and loss of eligibility leave it held."
      ],
      frs: [
        "System MUST assign every ingested value a trust class from its source before any model reads it.",
        "System MUST verify that each extracted value appears at its claimed location in the source document.",
        "Risk signals MUST only be able to hold a payment, never allow one.",
        "System MUST hold or deny any payment whose bank details do not match a verified supplier record.",
        "System MUST require three different people as requester, verifier and steward for supplier onboarding and bank changes.",
        "System MUST verify every agent request's signature and load agent mandates only from a trusted store.",
        "System MUST evaluate every proposal with one policy that gives identical decisions in the browser and the backend.",
        "System MUST deny on any undefined result, timeout, error, invalid input or unknown value.",
        "Approvals MUST bind to the canonical payment record and be voided by any material change, expiry, revocation or policy change.",
        "System MUST execute a payment only with a fresh, single-use, short-lived permit, exactly once.",
        "System MUST bind duplicate decisions to the same version and trusted evidence and reveal the decisions only after independent submission.",
        "System MUST revalidate the duplicate resolution at approval, permit issuance and execution.",
        "System MUST record every decision and supplier change in a tamper-evident history.",
        "System MUST NOT move real money, call real payment rails or store real personal data."
      ],
      entities: [
        ["Supplier", "A business that can be paid, with verified domains and contacts on file."],
        ["Bank account", "An account belonging to a supplier, with a status from pending to verified."],
        ["Evidence field", "A value from an email or invoice, with its source location and trust class."],
        ["Agent and mandate", "A signing agent and the versioned limits on what it may propose."],
        ["Payment proposal and decision", "What the agent asked for, and the policy's allow, hold or deny with reason codes."],
        ["Approval and permit", "A passkey signature over the canonical record, and the single-use authority to execute it."],
        ["Audit entry", "A chained record of a decision or change, covered by signed checkpoints."]
      ],
      sc: [
        "Zero harmful simulated executions in both modes on the 96-case holdout (result: 0 and 0). Boundary case O12 is a known limit.",
        "Fewer than 5% of legitimate payments are held (result: 0 of 18).",
        "Every altered, expired, revoked, replayed or concurrent approval attempt is refused (result: 17 of 17).",
        "A payment decision takes under 250 ms at the 95th percentile with no model in the path (result: measured percentiles are in the evaluation report).",
        "Analysts resolve a held case faster with the investigation workspace. [NEEDS CLARIFICATION: baseline not yet measured.]"
      ],
      assumptions: [
        "Payment rails, banks and supplier verification are simulated; every company, person and account is fictional.",
        "One organization; multi-tenancy and single sign-on are out of scope.",
        "Agents can sign their requests; an unsigned agent is not supported.",
        "Invoices arrive as email with PDF attachments."
      ]
    },

    "modelroi-ai-redesign": {
      branch: "001-evidence-first-results",
      status: "Draft",
      input: "Redesign the studio front end so people choosing a model can tell measured, judged and estimated evidence apart and reach a decision.",
      stories: [
        {
          title: "Read a decision summary", priority: "P1",
          text: "After a benchmark, the user sees one summary: which models passed the gates, which did not and why, the provisional ranking, and how sure we are.",
          why: "Reaching a decision is the job; today it is spread across several sections.",
          test: "Open Results for recorded runs, including one where a model fails a gate and one on draft cases; the summary states the correct outcome for each.",
          scenarios: [
            ["a benchmark of three models where one misses the success gate", "the user opens Results", "the summary ranks two models and shows the third as not ranked, with the failed gate and its measured value"],
            ["a run on draft cases", "the user opens Results", "the summary says plainly that no winner is claimed"]
          ]
        },
        {
          title: "Tell measured, judged and estimated apart", priority: "P2",
          text: "Every value on screen shows what kind of evidence it is, with a consistent visual treatment.",
          why: "Prevents choosing on a judge's opinion as if it were a measurement.",
          test: "Show five values to a tester; they label each kind correctly.",
          scenarios: [
            ["a judge grade", "it is displayed anywhere", "it carries the judged treatment, the judge model and the rubric version"],
            ["a cost per success with missing provider fees", "it is displayed", "it carries the estimated treatment and names the missing input"]
          ]
        },
        {
          title: "Understand uncertainty without statistics training", priority: "P3",
          text: "Success rates show as a range with a sentence; pairwise comparisons show a verdict in words, with the exact statistic available on demand.",
          why: "Makes the existing statistics usable by product managers.",
          test: "Testers correctly say whether model A is reliably better than model B from the screen alone.",
          scenarios: [
            ["a success rate with a 95% interval", "the user reads it", "a range bar and a plain-language sentence are shown, and the exact interval appears on hover or focus"],
            ["two models whose difference is not significant after correction", "the user compares them", "the verdict says they are not reliably different"]
          ]
        },
        {
          title: "Get a first result without help", priority: "P4",
          text: "A new user is guided through setup and can run a sample benchmark on whatever models are installed.",
          why: "A user who never sees a result never gets value.",
          test: "A first-time tester reaches a completed comparison unaided.",
          scenarios: [
            ["no local models are installed", "the user opens the studio", "a checklist shows each missing requirement with the action that fixes it"],
            ["setup is complete", "the user starts the sample benchmark", "it runs on the installed models and opens the decision summary"]
          ]
        },
        {
          title: "Share the decision", priority: "P5",
          text: "The user exports a one-page decision brief to share with a team.",
          why: "Decisions are made with others, but this depends on the summary existing first.",
          test: "Export a brief from a recorded run; it contains the question, models, gates, decision, uncertainty, limits and run fingerprint.",
          scenarios: [
            ["a completed run", "the user exports a brief", "a Markdown and printable page is produced with the run's model digests, dataset hash and settings"]
          ]
        }
      ],
      edges: [
        "What happens when every model fails the gates? The summary says no model qualifies and shows each failed gate.",
        "How does the system handle a judge that is unavailable? Measured results still show; grades are marked unavailable, never zero.",
        "What happens when only one model is selected? The summary describes that model against the gates without a ranking.",
        "How does the layout handle long model names and a 320 px screen? Names truncate with the full name available; no horizontal scrolling.",
        "What happens when a user changes ranking weights? [NEEDS CLARIFICATION: re-ranking with custom weights needs a new API endpoint.]"
      ],
      frs: [
        "System MUST mark every displayed value as measured, judged or estimated, with a distinct visual treatment.",
        "System MUST show the judge model and rubric version with every judged value.",
        "System MUST name the missing input for every estimated value.",
        "System MUST show a decision summary first on Results, including models not ranked and the gate each failed.",
        "System MUST state that no winner is claimed when a run uses draft cases.",
        "System MUST present success-rate intervals and pairwise comparisons in plain language, with the exact statistic available on demand.",
        "System MUST guide first-time users through missing setup requirements and offer a sample benchmark.",
        "Users MUST be able to export a decision brief with the run's fingerprint.",
        "The front end MUST NOT compute, estimate or predict any result or progress; every figure comes from the API.",
        "System MUST meet WCAG 2.2 AA and work without horizontal scrolling down to 320 px."
      ],
      entities: [
        ["Run", "A prompt comparison or benchmark, with its settings, models and fingerprint."],
        ["Measurement", "A value observed directly: task success, schema compliance, latency, tokens, errors."],
        ["Judge grade", "An assessment by the judge model, with its rubric version and reason."],
        ["Estimate", "A derived value with incomplete inputs, such as cost per success."],
        ["Gate", "A minimum bar a model must clear to be ranked."],
        ["Decision brief", "A shareable summary of one run's outcome and its uncertainty."]
      ],
      sc: [
        "At least 90% of testers correctly label on-screen values as measured, judged or estimated.",
        "At least 80% of testers correctly say whether one model is reliably better than another.",
        "At least 80% of testers complete \"choose a model under a 10 s p95 limit\".",
        "A first-time user completes a first comparison in under 5 minutes using sample data.",
        "The redesign scores 80 or more on the System Usability Scale.",
        "Zero accessibility violations in automated checks, and the initial bundle grows by no more than 10%."
      ],
      assumptions: [
        "The evaluation API is unchanged, apart from a re-ranking endpoint if weights become editable.",
        "The current Svelte and Tailwind stack is kept.",
        "Five pilot testers are available for each study round.",
        "The interface is in English."
      ]
    }
  };
  window.PRDS.docs.forEach(function (d) { d.spec = specs[d.slug]; });
})();
