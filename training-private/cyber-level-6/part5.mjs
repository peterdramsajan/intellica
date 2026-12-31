// Level 6: risk transfer for agent incidents, and operational resilience law with concentration risk (course lessons 13 and 16), added in cp114.
// Running example: Asterion Group (Doubles-to-Go and ClinicBook). Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
// This is training, not legal or insurance advice: coverage and regulatory duties depend on the wording of the policy, the contract and the jurisdiction.
import { quiz } from './quiz.mjs';
export default [
{
  n: 13, title: 'Risk transfer: insurance and contractual allocation for agent incidents',
  lead: 'Some risk is accepted, some is reduced, and some is moved to an insurer or a supplier. This lesson teaches how to ask whether a loss caused by an agent would actually be paid, how silent, affirmative and excluded AI cover differ, how contracts allocate loss between you, the platform and the model provider, and how to present the gaps to the board without pretending that insurance replaces controls.',
  slides: [
    ['What risk transfer can and cannot do', 'Separate transferring the cost from transferring the responsibility.',
      'Treat insurance and indemnities as a way to pay for some losses after they happen, never as a reason to accept more risk than your appetite allows, because the duty, the harm and the reputation stay with you.',
      'A 2026 arXiv paper from the AIFT group (2605.18784, abstract read 2026-12-30) maps 55 AI threat classes against 26 insurance products and finds that affirmative AI cover differs by risk emphasis, while parts of the wider liability market add AI exclusions or narrow older wording. Cover that exists on paper is conditional on wording, warranties and the insurer’s view of your controls (inference).',
      'For three agent losses (a wrong payment, a data leak, an outage), write what would be transferred and what would remain with Asterion.',
      'A director says "we are insured, so the risk is covered". Name two things insurance does not transfer.'],
    ['Silent, affirmative and excluded', 'Classify each policy’s position on AI.',
      'Read each policy line for an explicit AI position, because silence invites a dispute, an exclusion removes cover, and an affirmative grant is only as good as its conditions.',
      'A Fenwick note (read 2026-12-30) describes a move away from "silent AI" cover, with insurers adding AI-specific exclusions or revised forms ahead of 2026 renewals, and coverage fragmenting across cyber, technology errors and omissions, directors and officers, and employment practices lines, creating gap risk. An Insurance Journal article of 2026-08-31 (read) reports that for the most part insurers were clarifying how existing wording applies rather than adding exclusions. The sources disagree on emphasis, so treat both as signals and read your own wording.',
      'Make a table of your policy lines with one column for silent, affirmative or excluded and the clause that says so.',
      'Your cyber policy does not mention AI. What should you ask the broker before renewal?'],
    ['Agent losses that fall between lines', 'Find the loss scenarios that no single policy clearly covers.',
      'Walk each realistic agent scenario through every policy line and note where the answer is unclear, because agents can cause loss without a classic hack, using access they were deliberately given.',
      'A Canadian Press and Bloomberg report of 2026-08-27 (read via a reprint, 2026-12-30) quotes the point that agents can cause losses without triggering a traditional security event, and an Insurance Business article of 2026-10-09 (read) says some cyber policies may not cover a rogue agent. Examples of gap scenarios: a coding agent deletes production data, an agent pays a fraudulent invoice, an agent leaks customer data to a third party (inference from those reports).',
      'Write four scenarios and, for each, the policy lines that might respond and the doubt in each.',
      'An agent with proper access deletes a production database on a bad instruction. Is it a hack under your cyber wording?'],
    ['Conditions, warranties and evidence', 'List what the insurer will ask you to prove.',
      'Treat the proposal form and the policy conditions as control requirements, and keep the evidence ready, because a loss can be refused when a stated control was not in place.',
      'Underwriters ask about controls such as multi-factor access, backups and incident response, and now ask about AI governance, inventories and human oversight (inference; the Willis and Gallagher findings reported in an Insurance Business article, read 2026-12-30, show a market moving from silent assumptions to explicit warranties or exclusions). Your governance file is the evidence.',
      'List five statements you made, or would make, on a proposal form about agent controls and the evidence for each.',
      'The proposal says all agents have human approval for payments. One does not. What is the exposure?'],
    ['Allocate the loss in contracts', 'Compare the indemnity and liability clauses of the platform and the model provider.',
      'Read each supplier contract for who bears loss from model errors, outages, data exposure and downstream agent actions, and compare caps with your estimated loss, because a liability cap of one year’s fees may be far below a serious incident.',
      'The earlier lessons on procurement and model-provider assurance cover contract clauses. Here the question is financial: cap, exclusions, indemnity for intellectual property or data, notice duties and the interaction with your insurance (inference).',
      'For one supplier, write the cap, the main exclusions and your estimated worst-case loss for a serious agent incident.',
      'A provider’s liability cap is 200,000 dollars and your estimated loss is 4 million. Who bears the difference?']
  ],
  guide: [
    'Risk transfer is the last option in the usual list, after avoiding, reducing and accepting. Many people reach for it first because it feels like a way of making the problem someone else’s. It does not remove the duty to prevent harm, it rarely pays for reputation or customer trust, and for agent incidents the cover itself is unsettled, so the first job is to find out what you actually have.',
    'The practical work is reading. For each line of insurance, find the wording on AI and on losses caused by a system acting within its permissions. For each major supplier, find the cap and the exclusions. Then take your worst plausible agent scenarios and see where the answer is yes, no or unclear. The unclear ones are the board’s business: either buy clarity, add a control, or accept the residual risk by name.',
    'Insurers and counsel are also watching your controls. Statements on a proposal become conditions, and a missing control can become a reason for a refusal. That makes the governance file more valuable, because it is the evidence. Keep the answers consistent: what you tell the insurer, the regulator and the board about the same agent should match.'
  ],
  case: 'Illustrative case. Priya, Asterion’s risk lead, asks the broker how a loss would be treated if a Doubles-to-Go agent paid 300,000 dollars to a fake supplier after a poisoned invoice. The cyber wording is silent on AI and defines a security event as unauthorised access, and the agent used its own credentials. The crime policy covers social engineering but needs a call-back verification that the agent did not perform. The technology errors and omissions policy belongs to ClinicBook only. Priya builds a table with four scenarios and three lines: two scenarios are "unclear" and one is "probably excluded". She also compares the platform contract (liability cap one year of fees, about 180,000 dollars) with her worst-case estimate of 2.5 million (Illustrative). She recommends to the board: add a payment approval control for new payees, ask the broker for written confirmation or an affirmative endorsement, raise the cap in the next renewal, and record the residual risk as accepted by the chief financial officer until then.',
  lab: {
    title: 'Map agent loss scenarios to insurance and contract cover',
    intro: 'Use the Asterion Group portfolio from your governance file, or invented policies and contracts. This is a written exercise on invented data; mark invented numbers Illustrative. It is not insurance or legal advice.',
    tasks: [
      'Write a scenario table of at least five rows starting | R1 |, with columns scenario, estimated loss, policy lines that might respond, position on AI (silent, affirmative or excluded) and doubt.',
      'Write the supplier allocation for two suppliers: the cap, the main exclusions, your worst-case estimate and the gap.',
      'List five statements you would make on a proposal form about agent controls and the evidence for each, and flag any that is not yet true.',
      'Write a board recommendation of four actions with owners, and name the residual risk that is accepted and by whom.'
    ],
    evidence: 'A scenario table of at least five rows starting | R1 |, two supplier allocations with gaps, five proposal statements with evidence, and a board recommendation with an accepted residual risk.',
    model: '**Scenarios.** | R1 | agent pays a fake supplier, 300,000 | cyber, crime | silent | defined as unauthorised access; agent used its own credentials | | R2 | coding agent deletes production data, 400,000 | cyber, technology errors and omissions | silent | not a hack under the wording | | R3 | agent sends customer records to a third party, 1,200,000 | cyber, privacy liability | affirmative in the endorsement | conditions on encryption and approval | | R4 | model provider outage stops refunds for two days, 250,000 | contingent business interruption | excluded for non-physical providers | wording to be confirmed | | R5 | agent gives wrong clinical scheduling advice, 600,000 | professional liability | silent | AI exclusion at renewal |.\n\n**Suppliers.** Platform contract: cap one year of fees, 180,000; exclusions for data loss caused by customer configuration; worst case 2,500,000; gap 2,320,000. Model provider: cap 200,000, excludes consequential loss and misuse; worst case 1,500,000; gap 1,300,000.\n\n**Proposal statements.** 1 All payments by agents above 5,000 need human approval: true for Doubles-to-Go, not yet for ClinicBook, so not to be stated until fixed. 2 Agent inventory is complete and reviewed quarterly: evidence the inventory with review dates. 3 Backups tested every quarter: evidence the test logs. 4 Agents run with least privilege: evidence the permission review. 5 Incident plan covers agents and was exercised this year: evidence the exercise report.\n\n**Board recommendation.** 1 Add a new-payee approval control (owner CFO, 30 days). 2 Seek written confirmation or an affirmative AI endorsement for R1 to R3 (owner risk lead, before renewal). 3 Ask the platform provider for a higher cap or specific indemnity (owner procurement, next review). 4 Record the residual risk for R4 and R5 as accepted by the chief executive until the wording is clarified. Numbers are Illustrative.'
  },
  rubric: [
    ['Scenarios', 'Lists generic risks', 'Scenarios with a loss but no policy mapping', 'At least five scenarios mapped to policy lines with a stated AI position and a named doubt'],
    ['Supplier allocation', 'Says the supplier is liable', 'Caps noted without a worst case', 'Cap, exclusions, worst case and the gap for two suppliers'],
    ['Evidence', 'Proposal answered from memory', 'Statements with no evidence', 'Five statements with evidence and an honest flag where one is not yet true'],
    ['Board recommendation', 'Buy more insurance', 'Actions without owners', 'Four owned and dated actions and a residual risk accepted by a named executive']
  ],
  quiz: quiz(13, [
    ['A director says "we are insured, so the risk is covered". What does insurance not transfer?',
      'The duty to prevent harm, and often the reputational damage.',
      ['The cost of any loss that has already happened.', 'The need to read the policy at renewal.', 'The insurer’s right to ask about your controls.'],
      'Insurance can pay for some losses after the event. Responsibility, harm to customers and trust stay with the organisation.'],
    ['Your cyber policy does not mention AI. What is the best question for the broker?',
      'Does the wording respond to a loss caused by an agent acting within its permissions?',
      ['Can the premium be paid monthly instead of yearly?', 'Does the policy cover the insurer’s own use of AI?', 'Will the insurer attend our board meeting?'],
      'Silent wording invites a dispute. Ask for a written answer or an affirmative endorsement for the scenarios that matter.'],
    ['An agent with proper access deletes a production database on a bad instruction. Why is cover unclear?',
      'The event may not meet a definition based on unauthorised access.',
      ['Insurers never cover data deletion of any kind.', 'The agent is a legal person who must be named.', 'Production data is always covered by the supplier.'],
      'Many wordings define a security event as an unauthorised intrusion. An agent using its own credentials may sit outside that definition.'],
    ['The proposal says every agent has human approval for payments, but one does not. What is the exposure?',
      'A loss through that agent could be refused or disputed.',
      ['The premium will be refunded automatically.', 'Nothing, because the proposal is not a contract term.', 'The insurer will fix the agent at its own cost.'],
      'Statements on a proposal can become conditions or warranties. A false control statement can give the insurer grounds to refuse.'],
    ['A provider’s liability cap is 200,000 dollars and your estimated loss is 4 million. Who bears the difference?',
      'You do, unless insurance or another indemnity responds.',
      ['The provider, because the cap is only advice.', 'The regulator, through a compensation scheme.', 'Nobody, because the loss is capped by law.'],
      'A contractual cap limits what the supplier pays. The rest falls on you or your insurers, which is why caps are compared with worst-case loss.']
  ]),
  sources: [
    'Leung, Zhang, Ling, Toyoda and Loh (AIFT), The Insurability Frontier of AI Risk, arXiv 2605.18784, 2026-05-06, abstract read 2026-12-30.',
    'Fenwick, The End of Silent AI: Emerging AI Exclusions, Coverage Fragmentation, and Practical Implications, read 2026-12-30 (excerpt). Insurance Journal, 2026-08-31, read 2026-12-30 (excerpt).',
    'Canadian Press and Bloomberg report, As AI agents go rogue, cyber insurers are adapting their policies, 2026-08-27, read 2026-12-30 via a reprint (excerpt). Insurance Business, A rogue AI agent could hack your company, and some cyber policies may not cover it, 2026-10-09, and Insurers face hidden AI liability as agent risks multiply (2026), read 2026-12-30 (excerpts).',
    'Coalition blog on affirmative AI coverage, 2026-03-18: vendor material, read 2026-12-30 and used only to show that affirmative wording exists. Policy wordings themselves were not read.',
    'The scenario table, proposal-evidence step and board recommendation are this course’s working method, labelled inference. The Asterion Group case, Priya and all figures are invented and marked Illustrative. Not insurance or legal advice.'
  ]
},
{
  n: 16, title: 'Operational resilience law and concentration risk: critical third parties and exit',
  lead: 'When many firms depend on the same few providers, one outage or breach becomes a sector event. This lesson teaches how operational resilience rules such as the EU Digital Operational Resilience Act treat critical ICT third-party providers, what that means for a firm that uses AI platforms and model providers, how to measure your own concentration and substitutability, and how to write an exit plan that has been tested.',
  slides: [
    ['Why concentration is its own risk', 'Say why dependency on one provider differs from ordinary supplier risk.',
      'Treat a dependency as a concentration when many functions, or many firms, rely on one provider that is hard to replace, because the failure is then correlated and cannot be handled by one firm’s controls.',
      'Under the EU Digital Operational Resilience Act (DORA), the three European Supervisory Authorities designate ICT third-party providers as critical based on their systemic importance, the critical or important functions they support and how substitutable their services are (EBA press release, read 2026-12-30). The same logic applies inside a firm: one model provider behind ten agents is a concentration (inference).',
      'List your providers, the functions that depend on each, and which would be hard to replace within 30 days.',
      'Ten agents across two business units all call one model API. What kind of risk is that, and who sees it?'],
    ['DORA and critical providers in outline', 'State, in your own words, what the oversight regime does.',
      'Know what a regime does and does not require of you, because oversight of a provider does not remove your own duty to manage the arrangement.',
      'On 16 December 2026 the ESAs published their second annual list of critical providers, now 19, subject to Joint DORA Oversight with the EBA as Lead Overseer, and said oversight would engage with them throughout 2027 (ESMA and EBA releases, read 2026-12-30). The first designation was on 18 November 2025 (ESMA release, read). A law firm summary (DLA Piper, read 2026-12-30) says the Lead Overseer can address recommendations to providers and inform regulated firms of risks identified, which regulated firms must take into account. Whether a provider you use is listed, and whether DORA applies to you at all, depends on your sector and jurisdiction; check with counsel.',
      'Write whether DORA, or a similar regime, applies to any Asterion entity and how you would find out.',
      'A provider you use is on the critical list. Does that remove your duty to assess it?'],
    ['The register and the contract', 'Keep a register of arrangements and the contract terms that regimes ask for.',
      'Maintain a register of every ICT arrangement with its function, criticality, subcontractors and exit route, and check contracts for the standard provisions, because supervisors and the designation process start from registers.',
      'The EBA and CNMV summaries (read 2026-12-30) say the designation drew on the registers of information that financial entities keep of their ICT contracts. The DLA Piper summary lists contract topics: security, availability and continuity, incident reporting, data and application portability to facilitate exit, testing and audit. Whether these apply to you is a legal question; the structure is a useful checklist anyway (inference).',
      'Write a register entry for the main model provider with the fields function, criticality, data, subcontractors, incident duties, audit rights and exit route.',
      'Your register has no entry for a hosted tool server that agents use daily. What do you do?'],
    ['Measure substitutability', 'Estimate how long and how hard it would be to replace each provider.',
      'Score substitutability by time to switch, data and prompt portability, and retesting effort, because an exit plan that has not been exercised is a guess.',
      'For model providers the lock-in can include prompts tuned to one model, evaluation sets, fine-tuned weights that cannot move, and tool formats. The earlier lesson on model change and exit governance covers decommissioning; here the question is time and proof (inference).',
      'For each provider write a switching time, the data and artefacts you can take, the retesting needed and the confidence in your estimate.',
      'Switching the main model needs 6 weeks of retesting and the board wants 7 days. What follows?'],
    ['Exit plans that have been tested', 'Write and test an exit plan for the most concentrated provider.',
      'Define triggers, a fallback, a data export, a retest plan and a decision owner, then exercise it at least once, because a plan that has never run will fail at the pace of the first outage.',
      'Stress tests and scenario exercises are covered in the resilience lesson of this course. For an exit, the exercise can be partial: run the key agents against the fallback model in a test environment and compare accuracy, cost and safety results (inference).',
      'Write the exit plan: triggers, fallback, export, retest, owner and the date of the last exercise.',
      'The exit plan exists but has never been exercised. How much weight should the board give it?']
  ],
  guide: [
    'Operational resilience law starts from a simple observation: a firm can run its own controls well and still fail because a provider it depends on fails. Regimes such as DORA add a layer of oversight over the most critical providers, and add duties for the firms that use them, such as registers, contract terms and exit planning. Whether they apply to you depends on your sector, but their structure is a useful template for any organisation with agents on a few platforms.',
    'Concentration is easy to create and hard to see. Each team picks the best model or platform for its own agents, and a year later one provider sits behind most of the business. The first job is a map: which functions depend on which providers, which are critical, and which would be hard to replace. The second job is to test what substitutable really means, in days or weeks, with real data and real agents.',
    'Be careful with what oversight of a provider gives you. It can reduce some risk and give you information, but it does not transfer your duty or your loss. Keep your own register, your own contract checks and your own exit plan, and exercise the plan. Take advice from counsel on which rules apply, and keep your claims modest: you can say what you assessed and tested, not that a provider is safe.'
  ],
  case: 'Illustrative case. Priya maps Asterion’s providers. One model provider supports 14 of 22 agents across Doubles-to-Go and ClinicBook, including refunds and appointment scheduling. Switching time is estimated at 6 weeks because prompts, evaluation sets and tool formats are tuned to that model. She finds that a hosted tool server used by seven agents is missing from the contract register. She checks with counsel whether DORA applies to either entity (ClinicBook’s payment partner is a regulated firm, so its requirements flow down by contract, and the details are left to counsel). She writes an exit plan with three triggers (a major outage over 8 hours, a material price change, a security incident at the provider), a fallback model, a weekly export of prompts and evaluation sets, and a retest plan. In an exercise she runs the 6 most important agents against the fallback in test: accuracy drops 4 points on refunds and 9 on scheduling (Illustrative), which she reports to the board along with the new target of 3 weeks to switch.',
  lab: {
    title: 'Map concentration and write a tested exit plan',
    intro: 'Use the Asterion Group portfolio or an invented one. This is a written exercise on invented data; mark invented numbers Illustrative. It is not legal advice: say which rules you think may apply and who would confirm.',
    tasks: [
      'Write a provider register of at least five rows starting | V1 |, with columns provider, functions and number of agents that depend on it, criticality, switching time, subcontractors and what you cannot take with you.',
      'State which operational resilience rules might apply to each entity, how you would confirm it, and what you would do anyway.',
      'Write the exit plan for the most concentrated provider: triggers, fallback, export, retest, decision owner and the date of the last exercise.',
      'Describe one exit exercise with at least three measured results and what the board is told, including a target switching time.'
    ],
    evidence: 'A provider register of at least five rows starting | V1 |, an applicability note, an exit plan, and an exercise with three measured results.',
    model: '**Register.** | V1 | main model provider | 14 of 22 agents, refunds and scheduling | critical | 6 weeks | two hosting subcontractors | fine-tuned weights | | V2 | platform and orchestration | all 22 agents | critical | 10 weeks | cloud host | run history format | | V3 | hosted supplier tool server | 7 agents | high | 2 weeks | unknown | none, but not in the register | | V4 | email and messaging provider | 9 agents | medium | 1 week | one | templates | | V5 | identity provider | all agents | critical | 12 weeks | cloud host | credential policies |.\n\n**Applicability.** DORA may apply to ClinicBook’s payment partner and flow to ClinicBook by contract; to be confirmed by counsel and the partner’s compliance team. For Doubles-to-Go in a non-financial sector, other rules may apply, to be confirmed. Anyway: keep the register, check contract provisions (incident notice, audit, portability, subcontractors) and exercise exit plans.\n\n**Exit plan for V1.** Triggers: outage over 8 hours, material price change, security incident at the provider. Fallback: a second provider already contracted, with a smaller test load. Export: weekly copy of prompts, evaluation sets and tool definitions to storage we control. Retest: the 6 most important agents on the fallback with the standard evaluation set. Owner: chief technology officer, with approval from the risk committee. Last exercise: 2026-11-18.\n\n**Exercise.** Six agents run on the fallback in test: refund accuracy 4 points lower, scheduling accuracy 9 points lower, cost per request 18 per cent lower, and the safety evaluation passed on 5 of 6 agents. The board is told that switching today would take about 6 weeks, would reduce quality, and needs two prompts rewritten. Target: 3 weeks within two quarters, with a repeat exercise in 6 months. Numbers are Illustrative.'
  },
  rubric: [
    ['Register', 'A list of vendors', 'Providers with no dependencies or criticality', 'At least five rows with dependencies, criticality, switching time, subcontractors and what cannot be taken'],
    ['Applicability', 'Assumes a rule applies or not', 'Names a rule but not how it is confirmed', 'Says which rules may apply, who confirms them, and what is done anyway'],
    ['Exit plan', 'Switch if needed', 'Triggers and fallback but no export or owner', 'Triggers, fallback, export, retest, owner and an exercise date'],
    ['Exercise', 'Plan only', 'An exercise with no measures', 'An exercise with three measured results, what the board was told and a target time']
  ],
  quiz: quiz(16, [
    ['Ten agents across two business units all call one model API. What kind of risk is that?',
      'A concentration risk, where one provider failure hits many functions.',
      ['A privacy risk, because the model sees customer data.', 'A compliance risk, because the API is external.', 'No special risk, because each team chose it separately.'],
      'Many dependencies on one hard-to-replace provider make failures correlated, which a single team cannot see or fix.'],
    ['A provider you use is on a regulator’s critical list. Does that remove your duty to assess it?',
      'No, because oversight of the provider does not replace your own duty.',
      ['Yes, because the regulator has assessed it for you.', 'Yes, but only for outages under four hours.', 'Only if the provider signs a statement of compliance.'],
      'Oversight can give you information and reduce some risk, but your register, contract checks and exit planning remain yours.'],
    ['Your register has no entry for a hosted tool server that seven agents use daily. What do you do?',
      'Add it, assess its criticality and check the contract terms.',
      ['Leave it out, because tools are not suppliers.', 'Wait for the next audit to find it.', 'Replace it before telling anyone about the gap.'],
      'A register is only useful if it is complete. Hidden dependencies often sit in the tools agents call.'],
    ['Switching the main model needs 6 weeks of retesting and the board wants 7 days. What follows?',
      'The gap is a risk to report, with actions to shorten the time.',
      ['The estimate is wrong, because boards set realistic targets.', 'The board should accept 7 days without testing.', 'The retest should be skipped in an emergency.'],
      'A measured switching time that misses the target is a finding. Actions such as portable prompts and a pre-tested fallback can close the gap.'],
    ['The exit plan exists but has never been exercised. How much weight should the board give it?',
      'Little, because untested plans tend to fail at the first real use.',
      ['Full weight, because it is written down.', 'Full weight, because the provider approved it.', 'None, because exit plans are never useful.'],
      'An exercise gives measured results and shows what is missing. A plan that has never run is a hope, not an assurance.']
  ]),
  sources: [
    'EBA, EIOPA and ESMA, press release of 2026-12-16, EBA, EIOPA and ESMA designate 19 ICT third-party providers as critical based on their 2026 DORA designation process, read 2026-12-30 (excerpts). ESMA and EBA release of 2025-11-18 on the first designation, read 2026-12-30 (excerpts).',
    'DLA Piper, Designation of critical ICT third-party providers under DORA, 2025-11-20, read 2026-12-30 (excerpt, law-firm summary). CNMV communication on the 2025 designation, read 2026-12-30 (excerpt).',
    'Regulation (EU) 2022/2554 (DORA) itself: not re-read. Whether it, or another resilience regime, applies to a given organisation is a legal question for counsel.',
    'The provider register, substitutability scoring and exit exercise are this course’s working method, labelled inference. The Asterion Group case, Priya and all figures are invented and marked Illustrative. Not legal advice.'
  ]
}
];
