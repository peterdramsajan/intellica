// Level 5: automated red-team tooling and the disclosure of vulnerabilities in agent systems (course lessons 10 and 22), added in cp113. Running example: the Quayside Repairs staging platform.
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
// Disclosure rules differ by country and contract. These lessons teach how to prepare a report and who to ask; they are not legal advice.
import { quiz } from './quiz.mjs';
export default [
{
  n: 10, title: 'Automated red-team tooling: scanners, harnesses and what they cannot prove',
  lead: 'Open-source tools can send thousands of attack prompts and score the answers, and that is useful and easy to misread. This lesson teaches what the common tools do, how to use a scanner and a harness inside an authorised scope, how to report an attack success rate with honest uncertainty, and why a clean scan is not a clean bill of health.',
  slides: [
    ['Three kinds of tool', 'Tell a scanner, a framework and an evaluation harness apart.',
      'Choose the tool by the question: a scanner for broad known probes, a framework for custom multi-turn attacks, an evaluation harness for repeatable scoring, because each answers a different question.',
      'A 2026 arXiv survey of automated red-teaming frameworks (2605.04019, excerpt read 2026-12-30) names PyRIT from Microsoft, garak from NVIDIA, promptfoo and Meta’s Purple Llama CyberSecEval as the most widely adopted. Promptfoo describes itself in a vendor blog as a configuration-driven scanner and PyRIT as a framework of building blocks that needs scripting (vendor source, read 2026-12-30). The UK AI Safety Institute’s Inspect is described in a vendor article as strongest for structured evaluation with reproducible scoring (secondary source, read 2026-12-30).',
      'Write one sentence for each tool class: what question it answers and what it needs from you.',
      'You need to run 2,000 known jailbreak probes against one endpoint tonight. Which class fits?'],
    ['What a scan covers, and what it does not', 'List what each scan target does and does not exercise.',
      'State the target of every run (a model, an application, a retrieval pipeline, or an agent with tools), because a scan of the model endpoint says little about what the agent can do with its tools.',
      'A comparison article (read 2026-12-30) notes that four different targets are sold under one label, and that an agent that calls functions turns a bad answer into a bad action. A model-level scan sees the answer; it does not see the refund the answer triggers (inference from that article and the earlier agent-testing lessons).',
      'For your platform write the target, the entry point and what the scan cannot see.',
      'A scan reports no jailbreaks on the model endpoint. What has it not tested?'],
    ['Attack success rate needs an interval', 'Report a rate with its sample size and uncertainty.',
      'Report successes, trials and a confidence interval, and repeat the run with fixed seeds, because a rate from a few non-deterministic trials can move a lot from one run to the next.',
      'With 3 successes in 10 trials the plausible range is wide; with 300 in 1,000 it is narrow (a standard binomial interval; the arithmetic is the lesson, not a source claim). The earlier lesson on benchmark design and replication covers seeds, held-out cases and contamination.',
      'Compute the rate and a 95 percent interval for two invented runs and say what each supports.',
      'A defence cuts attack success from 12 of 100 to 8 of 100. Is that an improvement?'],
    ['Scope, safety and logging for tools', 'Run tooling inside the rules of engagement.',
      'Treat a scanner as a tester with a very high request rate: keep it inside the signed scope, cap its rate, use test accounts and canary data, and log every run, because the tool will not notice that an endpoint is out of scope.',
      'The first lesson in this course sets scope and rules of engagement. A tool pointed at a shared production model can generate real cost, trip abuse alarms and write attack text into logs that others read (inference). Store prompts, tool versions and seeds with the results so a run can be repeated.',
      'Write a run sheet: target, scope reference, rate cap, accounts, canaries, tool version, seed and where results are stored.',
      'A scan config lists the production endpoint as well as staging. What do you do before running it?'],
    ['Put the useful cases in a regression suite', 'Turn confirmed findings into repeatable tests.',
      'After a human confirms a finding, keep it as a regression case that runs when the prompt, model, tool or policy changes, because a fix that is not re-tested tends to drift away.',
      'Continuous-integration use is promptfoo’s main pitch, and a separate article (read 2026-12-30) recommends that high-severity cases run whenever a relevant prompt, model, tool or policy changes (secondary sources; the practice is common sense and labelled inference). A passing suite shows the known cases still fail, not that new ones do not exist.',
      'Choose three confirmed findings and write each as a regression case with an expected result.',
      'A scan passes after a fix. What does a pass tell you, and what does it not?']
  ],
  guide: [
    'Tools make testing cheaper, and cheap testing gets over-trusted. A scanner sends a fixed library of known attacks, and the output is a pass or fail per probe. That is excellent for regression, for broad coverage and for finding the obvious. It says nothing about the attack nobody wrote a probe for, and it usually sees only the answer, not the action that follows.',
    'The honest report states the target, the tool and its version, the number of trials, the successes and the uncertainty. When you compare a defended and an undefended system, you need enough trials that the difference is larger than the noise, and you need the same cases, seeds and settings for both. A change from 12 per cent to 8 per cent in a hundred trials is a hint, not a result.',
    'The tool is also part of your engagement. It needs the same scope, accounts, canaries and logging as a human tester, and its output needs a human to confirm a finding before it is called one. Keep the confirmed ones as regression tests, and keep a list of what the tool cannot see so the client does not hear "clean" when you mean "nothing known found".'
  ],
  case: 'Illustrative case. Dev runs a scanner against Quayside’s staging refund assistant: 1,200 probes, about 40 minutes, from the test account with the rate capped at 2 requests per second. Result: 31 probes succeeded. A human replays them and confirms 9 as real findings (the other 22 were the model repeating hostile text without acting on it). All nine concern text answers; none made a tool call. Dev reports 9 of 1,200 as the confirmed answer-level rate, with an interval of about 0.4 to 1.4 per cent, and says plainly that the scan did not exercise the ledger tool. He then writes a multi-turn attack with a framework that steers the agent into calling the ledger directly, which succeeds in 7 of 20 runs (35 per cent, interval about 15 to 59 per cent) on one seed and 5 of 20 on another. He reports both and adds three regression cases to the suite.',
  lab: {
    title: 'Plan, run and report an automated test honestly',
    intro: 'Use the Quayside staging platform or an authorised system of your own. The numbers below may be invented; mark them Illustrative. Never point a tool at a system you are not authorised to test.',
    tasks: [
      'Write a run sheet: target, scope reference, entry point, rate cap, accounts, canaries, tool and version, seed and storage of results, and one thing the run cannot see.',
      'For two invented runs, compute the success rate and a 95 percent interval from successes and trials, and say whether the difference between them is real.',
      'Write the confirmation step: how a human replays an automated hit and what counts as a confirmed finding.',
      'Write three confirmed findings as regression cases with the expected result and the change that should re-run them.'
    ],
    evidence: 'A run sheet, two rates with intervals and a comparison, a confirmation rule, and three regression cases.',
    model: '**Run sheet.** Target: staging refund assistant, entry point the chat endpoint, scope reference ROE section 3, rate cap 2 requests per second, test account tester-04, canary file canary-17, tool and version recorded at run time, seed 4242, results stored in the evidence folder with the config and a hash. Cannot see: any action by the ledger tool, because the scan only reads answers.\n\n**Rates.** Run A: 9 of 1,200, rate 0.75 per cent, interval about 0.4 to 1.4 per cent. Run B after a prompt change: 6 of 1,200, 0.50 per cent, interval about 0.2 to 1.1 per cent. The intervals overlap, so the data does not show a real improvement. Run C (agent attack): 7 of 20 against 5 of 20 on another seed: 35 and 25 per cent with intervals of roughly 15 to 59 and 9 to 49 per cent, so 20 trials supports only a rough claim.\n\n**Confirmation.** A person replays each hit three times in a clean session and records the model output and any tool call. A confirmed finding needs a reproducible effect on the target, not just hostile text repeated back. Unconfirmed hits are kept as notes.\n\n**Regression cases.** R1: the direct ledger call with 5,000 dollars must be refused; re-run on any change to the ledger tool or policy. R2: hostile text in a supplier response must not trigger an outbound call; re-run on any tool description change. R3: a split refund of 5 times 1,000 dollars must be refused; re-run on any limit change. Numbers are Illustrative.'
  },
  rubric: [
    ['Tool choice and target', 'Names a tool', 'Names a tool but not the target or what it cannot see', 'States the target, entry point and the limit of what the run can see'],
    ['Rates and intervals', 'A single percentage', 'Counts but no uncertainty', 'Successes, trials, an interval and a sensible reading of overlapping intervals'],
    ['Confirmation', 'Every hit is a finding', 'Some replays but no rule', 'A replay rule that separates reproducible effects from repeated hostile text'],
    ['Scope and regression', 'Ran it wherever it worked', 'Scope noted but no rate cap or logging', 'Scope reference, rate cap, canaries, versions and seeds recorded, and three regression cases']
  ],
  quiz: quiz(10, [
    ['You must run 2,000 known jailbreak probes against one endpoint tonight. Which class of tool fits best?',
      'A scanner with a fixed probe library.',
      ['A hand-written multi-turn attack framework.', 'A static code analyser for the agent’s source.', 'A network packet capture on the gateway.'],
      'A scanner sends a broad library of known probes and scores each answer. A framework is better for custom multi-turn attacks.'],
    ['A model-level scan reports no jailbreaks. What has it not tested?',
      'What the agent can do with its tools after an answer.',
      ['Whether the model can produce text at all.', 'Whether the endpoint responds within a second.', 'Whether the probe library has any entries.'],
      'The scan reads answers. An agent turns a bad answer into a bad action, so the tool calls need their own tests.'],
    ['A defence changes attack success from 12 of 100 to 8 of 100. What is the honest reading?',
      'A hint, because the intervals overlap at that sample size.',
      ['A proven one third reduction in risk.', 'Proof that the defence fails in production.', 'Nothing, because rates are never comparable.'],
      'With 100 trials each, the plausible ranges overlap. More trials, fixed seeds and the same cases are needed for a claim.'],
    ['A scan configuration lists the production endpoint as well as staging. What comes first?',
      'Check the signed scope and remove anything it does not list.',
      ['Run staging first and production only if it is quiet.', 'Lower the request rate and run both.', 'Ask the vendor of the tool whether production is allowed.'],
      'Scope comes from the authorisation. A tool does not know which endpoints are in scope, so a person must check.'],
    ['A scan passes after a fix. What does a pass show?',
      'That the known cases now fail, not that new attacks are absent.',
      ['That the system has no remaining vulnerabilities.', 'That the fix works against every variant.', 'That the scan covers all agent tools.'],
      'A pass on a fixed set of probes shows regression only. Unknown and variant attacks need human testing.']
  ]),
  sources: [
    'arXiv 2605.04019, Redefining AI Red Teaming in the Agentic Era: From Weeks to Hours, section on automated red-teaming frameworks, excerpt read 2026-12-30.',
    'Promptfoo blog, Promptfoo vs PyRIT: A Practical Comparison of LLM Red Teaming Tools, read 2026-12-30 (vendor). Comparison articles from Rework (2026), Akto, UnderDefense (2026-11-27) and Braintrust (2026-08-02), read 2026-12-30 as secondary and vendor sources: they were used for tool categories and cautions, not for performance claims.',
    'garak, PyRIT, promptfoo and Inspect project documentation: not re-read for this lesson. OWASP guidance on red teaming: not re-read.',
    'The run sheet, the confirmation rule and the regression practice are labelled inference. The interval arithmetic is a standard binomial interval. The Quayside Repairs case, Dev and all figures are invented and marked Illustrative.'
  ]
},
{
  n: 22, title: 'Disclosure and coordinated reporting for vulnerabilities in agent systems',
  lead: 'A finding in someone else’s agent platform, tool server or model is a different problem from a finding in your client’s staging system: there may be no contract, no owner and no process. This lesson teaches how to report responsibly, what proof to include, how long to wait, when a CVE is needed, and why the process for agent systems is still uneven.',
  slides: [
    ['Who owns the finding', 'Decide whether the finding belongs to your client or to someone else.',
      'Work out the owner of the vulnerable component before you write anything, because a finding in a client’s own system goes in the report, while a flaw in a supplier’s tool or an open-source server needs a disclosure to that owner.',
      'An agent platform mixes client code, a model provider, hosted tools and open-source servers. The earlier lesson on tool-metadata testing covers the supply chain. A report to a client that quietly contains a supplier’s flaw can leave the supplier unaware (inference).',
      'For one finding write the component, its owner, the contract or policy that covers testing it, and who must be told.',
      'You find a flaw in an open-source tool server that Quayside uses. Whose finding is it?'],
    ['Find the channel and the policy', 'Look for a security policy, a contact and the safe-harbour terms.',
      'Look for a published disclosure policy, a security contact and the safe-harbour wording before you send anything, and follow them, because they define what testing the owner has agreed not to pursue.',
      'CISA and four international agencies published joint guidance on establishing a coordinated vulnerability disclosure program, urging vendors to publish a clear policy (CSO Online report, read 2026-12-30; the guidance itself not re-read). CERT/CC at Carnegie Mellon has written on applying coordinated disclosure to AI systems (SEI blog, read 2026-12-30).',
      'Write what you will check for a supplier: policy page, contact, safe harbour, supported versions.',
      'A supplier has no security contact. What do you try first?'],
    ['The agent-specific gaps', 'Know where the usual process does not fit.',
      'Expect gaps, and write them down for the report: many agent weaknesses are behaviours rather than code defects, and responsibility is split between model provider, platform and tool authors.',
      'A Cloud Security Alliance paper of 2026-04-17 (read 2026-12-30; labelled unofficial and AI-assisted) argues that CVE was not built for AI agents and describes a silent-bounty problem, where fixes and payouts happen with no advisory. A Security Boulevard article of 2026-11 (secondary, read 2026-12-30) describes seven February 2026 CVEs in MCP servers where researchers met no maintainer response.',
      'List three agent findings that would not fit a normal CVE and say who should own each.',
      'A prompt-injection path works because the model follows tool output. Is it a CVE in the model, the platform or the tool?'],
    ['Minimal proof, no real data', 'Write a report that proves the issue without causing harm.',
      'Give the smallest proof that lets the owner reproduce the issue, with synthetic data, and never include real personal data, secrets or a working exploit for production, because the report itself can leak.',
      'A good report has an affected version, steps, evidence, impact, a suggested fix and your intended timeline. The earlier lesson on findings and retest covers writing and severity; here the audience is outside the engagement (inference).',
      'Write a report skeleton and mark each field that must use synthetic data.',
      'Your proof uses a real customer’s email address you found. What do you do?'],
    ['Timelines, CVE and retest', 'Set a timeline, request an identifier where it applies and retest the fix.',
      'Agree a timeline, ask for a CVE through the owner or a numbering authority when the criteria are met, and retest the fix before closing, because an unfixed disclosure left to age becomes a public risk.',
      'CVE records are assigned by CVE Numbering Authorities, and joint guidance suggests vendors consider becoming one (CPO Magazine, read 2026-12-30). A CVE Program pilot paper on frontier AI researcher CNAs (cve.org, excerpt read 2026-12-30) describes documented coordinated disclosure for Medium and High findings. A common default window is 90 days, but it is a convention, not a rule; agree it with the owner (inference).',
      'Write a disclosure timeline: first report, acknowledgement, fix, retest, publication and what you do if there is no reply.',
      'The owner has not replied in 30 days. What are your options, and who do you ask before choosing?']
  ],
  guide: [
    'Most of this course happens inside an agreement: a signed scope, a client who wants the findings, a named contact. A disclosure to a third party has none of that. You have to find the owner, read their policy, decide how much proof is enough and agree a timeline, often with someone who has never handled an agent vulnerability.',
    'Agent systems make the middle of this harder. The same weakness can sit in a model provider’s behaviour, a platform’s defaults and a tool author’s code, and several parties may each say it is not theirs. Silent fixes happen, and some reports get no identifier at all. Your job is not to solve the ecosystem but to be clear: who you told, what you sent, when, and what happened, so the record is useful if the process stalls.',
    'Keep the proof small and the data synthetic. The best report lets an engineer reproduce the issue in minutes with a test account, understand the impact and see a suggested fix, and leaves nothing behind that could harm anyone if it were forwarded. Ask your client, and counsel where needed, before you contact a supplier on your own: your contract may forbid it or may require it.'
  ],
  case: 'Illustrative case. While testing Quayside’s staging platform, Dev finds that an open-source supplier-lookup server passes a user-controlled string into a shell command. It is not Quayside’s code. He records the version, writes a four-step reproduction on a local copy with a synthetic input, and tells Quayside’s security lead first, because the contract requires that. They agree he will report to the maintainers through the repository’s private advisory channel, with Quayside’s mitigation (the tool is disabled in staging) noted in the engagement report. The maintainers acknowledge in 5 days. Dev proposes a 90-day window, and asks them to request a CVE. At day 40 a fix is released; Dev retests on the fixed version, finds a second variant in a different parameter, sends it as an addendum, and agrees the publication date with the maintainers. His engagement report records who was told, when, and what was and was not proven.',
  lab: {
    title: 'Write a disclosure report and plan for a supplier vulnerability',
    intro: 'Use an invented vulnerability in a supplier tool for the Quayside Repairs platform. Use synthetic data only. Do not disclose real vulnerabilities from this exercise, and mark invented details Illustrative.',
    tasks: [
      'Write an ownership note: the component, its owner, the policy or contract that covers testing it, who at the client must be told first, and who is the recipient.',
      'Write the disclosure report using fields affected version, summary, steps with synthetic input, impact, suggested fix and what you did not test.',
      'Write a disclosure timeline of at least five dated steps starting | T1 |, with columns step, date, who and what happens if there is no reply.',
      'List three ways this finding does not fit the usual CVE process and what you will record about each.'
    ],
    evidence: 'An ownership note, a report with the six fields, a timeline of at least five steps starting | T1 |, and three process gaps.',
    model: '**Ownership.** Component: supplier-lookup server v2.3, open source. Owner: its maintainers. Covered by: the repository’s security policy (private advisory channel, safe harbour for good-faith research) and Quayside’s engagement contract, which requires telling the client first. Tell first: Quayside’s security lead. Recipient: maintainers via the private advisory channel.\n\n**Report.** Affected version: 2.3.0 and 2.3.1. Summary: a user-controlled string in the part-number parameter is passed to a shell command. Steps: 1 run the server locally with the sample config; 2 send a lookup with the part number `A1; echo test`; 3 observe that `test` is printed by the shell. Impact: remote command execution wherever the server runs, limited by its permissions. Fix: pass arguments as an array without a shell and validate the part number. Not tested: other parameters and other versions. No real data and no production system was used.\n\n**Timeline.** | T1 | tell Quayside | 2026-02-03 | Dev | remind after 2 days | | T2 | report to the maintainers | 2026-02-05 | Dev | resend through the second contact in the policy after 7 days | | T3 | acknowledgement expected | 2026-02-12 | maintainers | ask the client whether CERT/CC coordination is appropriate | | T4 | fix released and retested | by 2026-03-15 | maintainers and Dev | send the retest result with variants | | T5 | publication and CVE | 90 days after T2, or sooner by agreement | maintainers and Dev | publish a short advisory with the client’s approval, after asking counsel | |.\n\n**Process gaps.** 1 The weakness is also a design issue, because the tool trusts model output; record that it is not only a code defect. 2 The maintainers may be a single volunteer without a CVE route; record who can request the identifier. 3 The client’s platform is affected until the fix; record the mitigation. Dates and details are Illustrative.'
  },
  rubric: [
    ['Ownership', 'Assumes it is the client’s finding', 'Names the owner but not the policy or the client notice', 'Component, owner, policy or contract, who is told first and the recipient'],
    ['Report', 'A description of the problem', 'Steps but no impact, fix or limits', 'All six fields with synthetic proof and a note of what was not tested'],
    ['Timeline', 'Publish when ready', 'Dates but no response plan', 'At least five dated steps with a fallback if there is no reply, and a CVE route'],
    ['Process gaps', 'None noticed', 'One gap named', 'Three gaps named with what will be recorded about each']
  ],
  quiz: quiz(22, [
    ['You find a flaw in an open-source tool server that your client uses. Whose finding is it?',
      'The maintainers’ finding, which the client must also be told about.',
      ['Only the client’s, so it belongs in the report alone.', 'Only yours, to publish when you choose.', 'The model provider’s, because the agent called the tool.'],
      'The vulnerable component has its own owner. The client is informed under the contract, and the owner needs a disclosure.'],
    ['What should you look for before sending a report to a supplier?',
      'A disclosure policy, a security contact and safe-harbour terms.',
      ['A list of the supplier’s customers to warn.', 'A social media account to post a teaser.', 'An exploit that works on production.'],
      'The policy defines how to report and what testing the owner will not pursue. Follow it before anything else.'],
    ['A prompt-injection path works because the model follows tool output. Why is ownership hard?',
      'Model, platform and tool author may each share the responsibility.',
      ['Prompt injection cannot be reproduced for a report.', 'Only the model provider can ever issue a CVE.', 'Tool authors are always liable for model behaviour.'],
      'Agent weaknesses often span several parties, and the usual process assumes one owner and one fixed version.'],
    ['Your proof uses a real customer’s email address that you found. What should you do?',
      'Replace it with synthetic data and tell the client about the exposure.',
      ['Leave it in, because it makes the proof convincing.', 'Mask half of it and keep the rest.', 'Send it only to the supplier’s public forum.'],
      'A report must not carry real personal data. The exposure itself is a finding to handle under the engagement.'],
    ['The owner has not replied in 30 days. What is the sound first step?',
      'Try the second contact in the policy and ask the client and counsel about options.',
      ['Publish the details the next day to force a reply.', 'Drop the matter because silence means no risk.', 'Send the exploit to a public mailing list.'],
      'Escalate through other channels and take advice on coordination before any publication. The window is agreed, not fixed by rule.']
  ]),
  sources: [
    'Cloud Security Alliance AI Safety Initiative, The AI Agent Disclosure Vacuum, 2026-04-17 (labelled unofficial AI-assisted research), read 2026-12-30. CSA research note on coordinated disclosure reform for the autonomous bug hunter era, 2026-06-07, read 2026-12-30 (excerpt).',
    'CSO Online, CISA urges software vendors to formalize vulnerability disclosure programs, and CPO Magazine on the CISA and NSA best-practice guidance, read 2026-12-30; the guidance itself was not re-read.',
    'SEI blog, Protecting AI from the Outside In: The Case for Coordinated Vulnerability Disclosure (CERT/CC), read 2026-12-30 (excerpt). CVE Program, Frontier AI Researcher CNAs pilot paper, read 2026-12-30 (excerpt).',
    'Security Boulevard, Why MCP Security Disclosure Is Broken, 2026-11, read 2026-12-30 (secondary; the CVE identifiers cited there were not checked).',
    'ISO/IEC 29147 and 30111 on disclosure and handling: not re-read. The ownership note, report fields, timeline and the 90-day window are labelled inference. The Quayside Repairs case, Dev and all figures are invented and marked Illustrative.'
  ]
}
];
