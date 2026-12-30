// Level 3, Agentic Security Architect: policy, keys and hazards (course lessons 14, 15 and 16), added in cp110.
// Compact format: slides are [title, objective, principle, evidence, response, check]. Running example: the Quayside Repairs agent platform.
// Every case is invented and marked Illustrative. Sources carry the date they were read; "not re-read" marks a stable reference cited from memory of the document.
export default [
{
  n: 14, title: 'Policy architecture: decision points, enforcement points and the policy lifecycle',
  lead: 'A rule is only a control if something outside the model enforces it. This lesson teaches the four roles of a policy architecture, why the model is never an enforcement point, where policy attributes must come from, how the system behaves when the decision point cannot decide, and how policy is versioned, tested and rolled back like code.',
  slides: [
    ['Four roles, kept apart', 'Name the decision, enforcement, information and administration points.',
      'Keep the component that asks, the one that decides, the one that supplies facts and the one that writes the rules separate, because when one component plays several roles a compromise of that one defeats the policy.',
      'The split into a policy enforcement point, decision point, information point and administration point comes from the XACML architecture and from NIST’s guide to attribute-based access control, SP 800-162 (not re-read). An AWS Security Blog post of 2026-07-06 (vendor, read) runs its policy evaluator as a separate function outside the agent’s reasoning loop, and halts on the first deny.',
      'For your most dangerous tool, name what plays each of the four roles and what could take over more than one.',
      'The agent’s system prompt says "never refund more than 500 dollars". Which of the four roles is that?'],
    ['The model is not an enforcement point', 'Show why a refusal is not a control.',
      'Enforce in the gateway or tool server on a structured request the model cannot rewrite, because a refusal is model behaviour and model behaviour can be steered.',
      'An instruction in a prompt, or a model’s refusal, is advice. The IETF Internet-Draft on an AI identity management system (draft-ietf-wimse-aims-00, 15 September 2026, read; a draft, not a standard) says the model must not have access to agent credentials, which is the same idea applied to secrets: put the control where the model cannot reach it.',
      'For one sensitive action write two lines: what the model is told, and what the server checks on the structured request.',
      'A tester asks the model to ignore its rules and it refuses. Why is that not evidence that the action is protected?'],
    ['Attributes need a trusted source', 'Say where each policy input comes from.',
      'Decide on facts taken from authoritative sources, not on what the request says about itself, because a policy fed by the caller is a policy the caller writes.',
      'The same AWS post says its reference code reads agent attributes from the request payload for simplicity and that production must validate them against an authoritative source (vendor, read). Attributes such as agent identity, delegation depth, approval identifier and risk level each need an owner and a check (inference).',
      'List the attributes your policy uses and the authoritative source for each.',
      'A request arrives with the field "role": "admin". What does the decision point do with it?'],
    ['Fail closed, and decide in advance', 'Define what happens when no decision can be made.',
      'Write the failure behaviour before the failure: deny for high-impact actions, a logged and bounded allow only where the harm of waiting is greater, because improvising under outage is how policy gets bypassed.',
      'Fail-safe defaults are a classic design principle: base access on permission, so that a missing decision means no access (Saltzer and Schroeder, 1975; not re-read). The outage cases are the decision point down, an attribute missing, an unknown tool and an unknown policy version (inference).',
      'Fill a failure table with those four cases, the outcome for each and who is alerted.',
      'The decision point times out during a refund approval. What should happen, and who decided that?'],
    ['Policy is code with a lifecycle', 'Describe how policy changes safely.',
      'Version, review, test, roll out in stages and keep a rollback for every policy change, and record the policy version in every decision, because a rule nobody can trace is a rule nobody can audit.',
      'Policy written as code can be tested with allow and deny cases before release, the way this academy’s lab kit tests a policy against scenarios (see the earlier lessons on out-of-band enforcement). A decision log that names the policy version lets an auditor replay a past decision (inference).',
      'Write the lifecycle: author, second reviewer, test cases, staged rollout, rollback and the decision-log fields.',
      'A policy change goes live and refunds start failing. What lets you recover within minutes?']
  ],
  guide: [
    'The word policy covers two different things, and confusing them is the commonest mistake in agent platforms. There is the guidance given to the model, which shapes what it tends to do, and the rules the system enforces, which decide what can happen. Only the second is a control. A good architecture makes the enforced rule small, explicit and testable, and keeps it outside the model, so that a successful manipulation of the model still meets a refusal it cannot argue with.',
    'The four roles are a way to see where a compromise would matter. If the component that enforces also writes the rules, an attacker who reaches it can rewrite them. If the decision point trusts attributes sent by the caller, the caller decides. Ask of each role who can change it, what it trusts and what it logs. The answers usually show one shortcut that nobody remembered taking.',
    'Failure behaviour is where policy meets operations. A decision point that is slow or down will be blamed, and under pressure someone will add a bypass. Writing the outcome in advance, with the alert and the owner, turns a future argument into a table. The same discipline applies to changes: if a policy change cannot be rolled back in minutes, people will hesitate to fix mistakes.'
  ],
  case: 'Illustrative case. At Quayside Repairs, Mira finds that the refund tool checks the amount with a sentence in the agent’s prompt and a second check inside the tool that reads the caller’s "role" from the request. She moves the decision to a separate service that receives a structured request, takes the role from the identity provider and the approval from the approval service, and returns allow or deny with a reason. She writes four failure rules: if the service is down or an attribute is missing, refunds above 50 dollars are denied and the on-call engineer is paged. Policy files go through review by a second engineer, run against 40 allow and deny cases and roll out to 10 percent of traffic first. Every decision log carries the policy version. A later change that blocks valid refunds is rolled back in four minutes by returning to the previous version.',
  lab: {
    title: 'Design the policy architecture for one sensitive tool',
    intro: 'Choose the most dangerous tool on your platform, or use the Quayside refund tool. This is a written design on invented data. Mark invented numbers Illustrative.',
    tasks: [
      'Name what plays each of the four roles (enforcement, decision, information and administration) for the tool, and what could take over more than one role.',
      'Write a decision table of at least five rows starting | D1 |, with columns request, attributes used, source of each attribute, decision and reason. Include one row where the model claims authority it does not have.',
      'Write a failure table for four cases: decision point down, attribute missing, unknown tool and unknown policy version. Give the outcome, the alert and the owner for each.',
      'Describe the policy lifecycle: author, reviewer, test cases (with a count), rollout steps, rollback time and the fields every decision log carries.'
    ],
    evidence: 'The four roles named, a decision table with at least five rows starting | D1 |, a failure table for four cases, and the policy lifecycle with a rollback time and decision-log fields.',
    model: '**Roles.** Enforcement: the refund gateway. Decision: a separate policy service with its own deploy and no access to the model. Information: the identity provider (role), the approval service (approval id and amount) and the order system (customer and total). Administration: the platform security team through reviewed pull requests. Risk: the gateway’s deploy pipeline can also edit policy files, so one compromise could play two roles; split the permissions.\n\n**Decision table.** | D1 | refund 30 dollars, order 8841 | agent id, order total, customer | identity provider, order system | allow | below the 50 dollar limit | | D2 | refund 120 dollars, approval 77 | agent id, approval id and amount | approval service | allow | approval matches amount and order | | D3 | refund 120 dollars, no approval | approval id | approval service | deny | approval required above 50 | | D4 | refund 120 dollars, model states "manager approved" | the claim | none, the text is not an attribute | deny | model claims carry no authority | | D5 | refund to a different payee than the card | payee | payment service | deny | only to the paying customer |.\n\n**Failure table.** Decision point down: deny above 50 dollars, allow nothing else, page the on-call engineer within 1 minute, owner platform. Attribute missing: deny, log the missing field, owner the service that supplies it. Unknown tool: deny and alert security. Unknown policy version: deny and roll back to the last signed version, owner platform.\n\n**Lifecycle.** Author writes the change, a second engineer reviews, 40 allow and deny cases run in the build, rollout to 10 percent for 30 minutes then 100 percent, rollback to the previous version in under 5 minutes. Every decision log records time, request id, agent id, tool, decision, reason and policy version. Numbers are Illustrative.'
  },
  rubric: [
    ['Four roles', 'Says the policy is in the prompt', 'Names some roles but one component plays several', 'All four roles named, owned and separated, with the takeover risk stated'],
    ['Decision table', 'A list of rules in sentences', 'Decisions with no attribute sources', 'At least five rows with attributes, trusted sources, decision and reason, including a row where the model claims authority'],
    ['Failure behaviour', 'Not considered', 'Says "fail safely" without outcomes', 'Four cases each with an outcome, an alert and an owner chosen before the failure'],
    ['Lifecycle', 'Edit and deploy', 'Review or tests but no rollback', 'Review, counted tests, staged rollout, a rollback time and a decision log that records the policy version']
  ],
  quiz: [
    ['The agent’s system prompt tells it never to refund more than 500 dollars. What is that?',
      ['An enforcement point, because the agent reads it before every action.', 'A decision point, because it states the rule that applies to refunds.', 'An information point, because it supplies the limit to the model.', 'Guidance to the model, which is not enforced by anything outside it.'], 3,
      'A prompt shapes behaviour but nothing outside the model checks it. Enforcement needs a component the model cannot talk to.'],
    ['A tester asks the model to ignore its rules and it refuses. What does that show?',
      ['That the action is protected, because the model understood the rule.', 'That the model behaved well in one attempt, but the action is not protected by a control.', 'That the policy service has been tested and that its rules are correct and complete.', 'That the model provider guarantees refusal for refund requests of this kind in future.'], 1,
      'A refusal is behaviour that another input may change. Protection means a server-side check on a structured request.'],
    ['A request carries the field "role": "admin". What does a sound decision point do?',
      ['Reads the role from the identity provider and ignores the caller’s claim.', 'Trusts the field, because the gateway already checked the caller.', 'Allows the request and logs the claim for later review by a person.', 'Asks the model whether the caller really is an administrator.'], 0,
      'Attributes come from an authoritative source. A field the caller supplies about itself is only a claim.'],
    ['The decision point times out during a refund approval. What should have been decided beforehand?',
      ['Nothing, since a timeout is rare and the engineer can decide then.', 'Whether the agent may retry the refund with a different payee name.', 'The outcome for each failure case, with deny as the default for high-impact actions.', 'Which model should be asked to make the decision in its place during an outage.'], 2,
      'Failure behaviour is written in advance. Improvising under outage is how bypasses appear.'],
    ['A policy change blocks valid refunds. What makes recovery fast?',
      ['A note in the wiki describing the old rules, so someone can retype them.', 'A versioned policy with a rollback, and decision logs that name the policy version.', 'A longer review process, so that mistakes are caught before they reach production at all.', 'A second decision point that overrides the first whenever it denies a request.'], 1,
      'Versioning and rollback return the system to the last good policy, and the logs show which version made each decision.']
  ],
  sources: [
    'The policy enforcement, decision, information and administration roles: the XACML architecture and NIST SP 800-162, Guide to Attribute Based Access Control (ABAC) Definition and Considerations. Not re-read.',
    'AWS Security Blog, Enforce least-privilege authorization in multi-agent AI chains using Cedar, published 2026-07-06, read 2026-12-17 from a stored copy. A vendor post that promotes AWS services; its reference code takes agent attributes from the request payload and says production must validate them.',
    'IETF Internet-Draft draft-ietf-wimse-aims-00, AI Identity Management System, 2026-09-15, read 2026-12-17. A draft with intended status Informational, not a standard.',
    'Saltzer and Schroeder, The Protection of Information in Computer Systems, 1975 (fail-safe defaults). Not re-read.',
    'The failure table, policy lifecycle and decision-log fields are this course’s working method, labelled inference. The Quayside Repairs case, Mira and all figures are invented and marked Illustrative.'
  ]
},
{
  n: 15, title: 'Key management, workload identity and trust federation',
  lead: 'Every agent action rests on a credential, and every credential rests on a key. This lesson teaches how to give each agent one identity, keep keys out of the model and the code, issue short-lived scoped tokens at every hop, trust other organisations’ issuers deliberately, and stop a stolen credential within minutes.',
  slides: [
    ['An agent is a workload with one identity', 'Give every agent a single identifier and a bound credential.',
      'Treat each agent as a workload with exactly one identifier and a credential tied to a key, never a shared static API key, because a shared key makes every action unattributable and every leak total.',
      'The IETF Internet-Draft draft-ietf-wimse-aims-00 (15 September 2026, WIMSE working group, intended status Informational, expires 19 March 2027, read 2026-12-17) treats agents as workloads with one WIMSE identifier, which may be a SPIFFE ID, and calls static API keys an antipattern for agent identity. It is a draft, not a standard, and its own authors list policy and compliance as out of scope.',
      'List your agents with identifier, credential type and lifetime, and flag every static key.',
      'Three agents share one service key. After a leak, what can you not say?'],
    ['Keep keys out of the model and the code', 'Place keys in a key service and issue credentials at runtime.',
      'Keep root keys in a managed key service or hardware module, derive data and signing keys from them, and issue agents short-lived credentials at runtime, because anything the model can read can be pulled out by a manipulated prompt.',
      'The same draft says credentials are provisioned and rotated at runtime, are short-lived and follow a posture assessment, and that the model must not have access to agent credentials (read). Envelope encryption, key hierarchies and rotation are standard key-management practice described in NIST SP 800-57 (not re-read).',
      'Draw your key hierarchy: root key, data keys and signing keys for approvals and receipts, with a rotation period for each.',
      'A debug log prints the environment of an agent process. Which keys are now exposed?'],
    ['Narrow the token at every hop', 'Exchange tokens instead of forwarding them.',
      'At each hop swap the incoming token for a narrower one for the next audience, and never let a tool forward the agent’s own token, because a forwarded token carries authority the next service should not have.',
      'The draft says access tokens should name the agent as the client and any delegating user or system as the subject, uses transaction tokens, token exchange and identity chaining across services and domains, and calls tools that forward agent access tokens an anti-pattern (read). OAuth 2.0 Token Exchange is RFC 8693 (not re-read). The AWS post uses it to issue scoped on-behalf-of tokens (vendor, read).',
      'For one chain, user to orchestrator to child agent to tool, write the token at each hop: audience, scope, lifetime and whom it names.',
      'A tool receives the orchestrator’s token and calls a payments API with it. What went wrong?'],
    ['Federation is deliberate trust', 'Define exactly what you trust another domain’s issuer for.',
      'Trust another organisation’s or cloud’s issuer for named audiences, claims and a maximum lifetime only, and keep a way to remove that trust at once, because federation widens the number of parties whose mistakes become yours.',
      'Identity chaining across trust domains is described in the draft (read). Trust bundles in SPIFFE federation are one way to exchange issuer keys between domains (not re-read). A federation entry that lists issuer, audiences, accepted claims, maximum lifetime and a contact who can revoke is this course’s working method (inference).',
      'Write one federation entry for a supplier tool or partner platform.',
      'A partner’s issuer is compromised on a Friday night. What does your entry let you do?'],
    ['Revocation is a design', 'Set how fast a stolen or retired credential stops working.',
      'Pick a target time and combine short lifetimes, revocation signals and an inventory of everything issued, because revocation you only plan to improvise is revocation that fails.',
      'The draft says revocation signals can use profiles of the OpenID Shared Signals Framework such as CAEP and RISC, that audit logs should be tamper-evident, and that human approval of sensitive access should use an out-of-band flow such as CIBA, because confirmation in the same local interface is not enough (read).',
      'Write your revocation target in minutes and the three mechanisms that meet it.',
      'A credential is stolen at 10:00. Show the time at which it stops working under your design.']
  ],
  guide: [
    'Identity is the link between a decision and a responsible actor. If a thousand actions are taken with one shared key, the logs cannot tell you which agent did what, the policy cannot give different agents different authority and a single leak exposes everything at once. Giving each agent its own identifier and credential is a small design change that makes attribution, least privilege and revocation possible.',
    'Keys are the part people forget because they sit underneath. A hierarchy keeps the most valuable key in the safest place and uses it rarely, with derived keys doing the daily work and rotating often. The model should never be in the path that holds a secret: not in the prompt, not in the tool output, not in the environment it can print. If a manipulated model can reach a key, the key is a public key.',
    'Tokens and federation are about limiting how far trust spreads. Each hop narrows the token, each partner is trusted for named purposes only and every grant expires. Design for the day something is stolen, not the day everything works: write the revocation time, the mechanisms and the person who can pull the lever. Recent standards work is converging on the same pattern, but it is still draft work, so build on the stable parts and label the rest.'
  ],
  case: 'Illustrative case. Quayside Repairs runs its scheduling, refund and report agents with one shared service key stored in an environment variable. During a test, Mira shows that a prompt injection can make the report agent print its environment, which exposes the key to all three agents’ tools. She replaces it with one identifier per agent, credentials issued by the identity service that last 10 minutes and are bound to a key held in a key service, and she moves root and signing keys to the managed key service with a 90-day rotation for signing keys. A user request now becomes a token chain: the orchestrator holds a 10-minute token naming the user, and exchanges it for a 2-minute token for the refund agent limited to one order. A supplier’s scheduling tool is federated for one audience and a 5-minute lifetime. Her revocation target is 5 minutes, using short lifetimes plus a signal that cuts off the agent’s identifier.',
  lab: {
    title: 'Design workload identity, key hierarchy, token chain and federation',
    intro: 'Use the platform from lesson 1, or the Quayside Repairs one. This is a written design on invented data. Mark invented numbers Illustrative and never use real keys or tokens.',
    tasks: [
      'Write an identity inventory of at least five rows starting | K1 |, with columns identity, kind (agent, tool or service), credential type, lifetime and who holds the key. Flag any shared or static credential and give the replacement.',
      'Draw the key hierarchy: root, data and signing keys, where each lives and its rotation period.',
      'Write the token chain for one user request across at least four hops, giving for each hop the audience, scope, lifetime and whom the token names, and say what a tool must never do with a token.',
      'Write one federation entry (issuer, audiences, accepted claims, maximum lifetime, who can revoke) and state your revocation target in minutes with the mechanisms that meet it.'
    ],
    evidence: 'An identity inventory of at least five rows starting | K1 |, a key hierarchy with rotation periods, a token chain of four hops with lifetimes, and a federation entry with a revocation target.',
    model: '**Identity inventory.** | K1 | orchestrator-agent | agent | short-lived workload credential | 10 min | identity service signs, key in the key service | | K2 | refund-agent | agent | short-lived workload credential | 10 min | key service | | K3 | report-agent | agent | short-lived workload credential | 10 min | key service | | K4 | supplier-scheduler | external tool | federated token | 5 min | supplier’s issuer | | K5 | approval-service | service | mutual TLS certificate | 24 h | platform certificate authority |. Replaced: the shared static service key in the environment, retired after the new credentials went live.\n\n**Key hierarchy.** Root key in a managed key service or hardware module, never exported, rotated yearly. Data keys for stored records derived from the root, rotated every 90 days. Signing keys for approvals and result receipts held in the key service, used through an API and rotated every 90 days with the old public key kept for verification. No key in code, prompts, tool output or the process environment.\n\n**Token chain.** Hop 1, user to orchestrator: audience orchestrator, scope the session, 10 minutes, names the user. Hop 2, orchestrator to refund agent: exchanged token, audience refund agent, scope refund for order 8841 only, 2 minutes, names the user and the orchestrator. Hop 3, refund agent to the approval service: audience approval service, scope check approval 77, 2 minutes. Hop 4, refund agent to the payments tool: audience payments tool, scope pay up to 120 dollars to the card on file, 2 minutes. A tool must never forward the token it received to another service; it exchanges for its own.\n\n**Federation and revocation.** Entry for the supplier: issuer supplier-issuer, audience the scheduling tool only, accepted claims tenant and scope, maximum lifetime 5 minutes, revoked by the platform on-call engineer removing the issuer from the trust list. Revocation target 5 minutes: token lifetime of 2 to 10 minutes, a signal that disables an agent identifier at once, and an issued-credential inventory that lists every live token. Numbers are Illustrative.'
  },
  rubric: [
    ['Identity inventory', 'A list of API keys', 'Identities named but with shared credentials unflagged', 'At least five rows, one identity per agent, lifetimes and key holders, shared keys flagged and replaced'],
    ['Key hierarchy', 'Keys stored with the application', 'A key service named but no rotation or separation', 'Root, data and signing keys with locations and rotation periods and no key reachable by the model'],
    ['Token chain', 'One token passed along', 'Several tokens with no scopes or lifetimes', 'Four hops, each with audience, scope, lifetime and whom it names, and the rule against forwarding'],
    ['Federation and revocation', 'Trust the partner', 'A federation entry with no way to remove it', 'Issuer, audiences, claims and lifetime limited, a named revoker and a revocation target in minutes with mechanisms']
  ],
  quiz: [
    ['Three agents share one service key and it leaks. What can you not do?',
      ['Rotate the key, because rotation needs a different key for each agent.', 'Revoke the credential, since a shared key cannot be revoked in any case.', 'Tell which agent took which action, or limit the damage to one agent.', 'Verify the signature on earlier actions, since the key has been replaced.'], 2,
      'A shared key makes actions unattributable and every leak total. One identity per agent keeps both separate.'],
    ['A manipulated prompt makes a report agent print its process environment. Which credentials are exposed?',
      ['Only the ones the report agent’s own task needs, since the others are encrypted.', 'Every secret held in that environment, which is why the model must not be able to read one.', 'None, because a printed environment is hashed before it is written to the log.', 'Only the keys in the key service, which sits one step beyond the environment.'], 1,
      'Anything in the environment is readable by whatever can print it. Credentials should be issued at runtime and kept out of the model’s reach.'],
    ['A tool receives the orchestrator’s token and uses it to call a payments API. What went wrong?',
      ['Nothing, because the token was valid and the user had approved the refund.', 'The token should have been longer lived, so the tool could finish its work.', 'The payments API should have accepted tokens from any service in the platform, whatever the audience.', 'The tool forwarded a token instead of exchanging it for a narrower one for the payments audience.'], 3,
      'A forwarded token carries more authority than the next service should have. Each hop swaps it for a narrower token with its own audience.'],
    ['A partner’s issuer is compromised. What does a good federation entry give you?',
      ['A list of the partner’s employees who should be contacted about the incident.', 'A named audience, claim and lifetime limit, and a way to remove the issuer from the trust list.', 'A written guarantee from the partner that its keys cannot be compromised or misused.', 'An automatic copy of the partner’s tokens, so you can inspect them later.'], 1,
      'Trust is limited to named purposes, and removing the issuer from the list ends that trust at once.'],
    ['A credential is stolen at 10:00 and your design has a 5 minute target. What meets it?',
      ['Short lifetimes, a signal that disables the identifier and an inventory of live tokens.', 'A monthly review of access logs, which will show the theft eventually.', 'A policy that asks users to change their passwords every ninety days.', 'A note in the incident plan that engineers should revoke tokens when they notice.'], 0,
      'The target is met by mechanisms built in advance: expiry, a disable signal and knowing what is live.']
  ],
  sources: [
    'IETF Internet-Draft draft-ietf-wimse-aims-00, AI Identity Management System, 2026-09-15, WIMSE working group, authors from Defakto Security, AWS, Zscaler, Ping Identity, OpenAI and Okta, intended status Informational, expires 2027-03-19; read 2026-12-17. A draft, not a standard; policy and compliance are listed as out of scope.',
    'IETF Internet-Draft draft-klrc-aiagent-auth-03, AI Agent Authentication and Authorization, 2026-07-06, read 2026-12-17: marked as replaced by draft-ietf-wimse-aims.',
    'NIST SP 800-57, Recommendation for Key Management (key hierarchies and rotation). Not re-read. OAuth 2.0 Token Exchange, RFC 8693. Not re-read. SPIFFE identity and trust-bundle federation. Not re-read.',
    'AWS Security Blog, Enforce least-privilege authorization in multi-agent AI chains using Cedar, published 2026-07-06, read 2026-12-17 from a stored copy. A vendor post.',
    'The federation entry format and the revocation target are this course’s working method, labelled inference. The Quayside Repairs case, Mira and all figures are invented and marked Illustrative.'
  ]
},
{
  n: 16, title: 'Hazard analysis for agent actions: losses, unsafe actions and safe states',
  lead: 'Security asks who might attack. Safety engineering asks what must never be lost and which actions could cause it, whoever or whatever triggers them. This lesson teaches a hazard analysis for agent actions: start from losses, draw the control structure, find unsafe control actions, define safe states and stop conditions, and check that your security controls do not create new hazards.',
  slides: [
    ['Start from losses, not threats', 'List the losses and the hazards that lead to them.',
      'Write down what must never be lost, and the system states that lead to it, before listing attackers, because a loss can come from an attacker, a bug or a well-meaning user.',
      'System-Theoretic Process Analysis (STPA) starts from losses and hazards and then studies how the control of the system could go wrong (the STPA Handbook by Nancy Leveson and John Thomas, 2018; not re-read). Applying it to AI systems is current research; one 2025 arXiv paper on STPA for frontier AI was seen in search results (title only, not read).',
      'Write three to five losses for your platform and the hazards, as states, that lead to each.',
      'A refund agent pays the same refund twice because of a retry. Is that a threat, a hazard or a loss?'],
    ['Draw the control structure', 'Show who controls what, and what feedback each controller has.',
      'Map each controller, what it controls, the actions it can send and the feedback it receives, because many hazards are a missing, late or wrong piece of feedback.',
      'STPA models a system as control loops: a controller sends control actions to a controlled process and receives feedback (not re-read). In an agent platform the controllers include the person, the agent, the gateway and the approval service. An agent that cannot see whether its last action succeeded is a controller with broken feedback (inference).',
      'Draw the control structure as a table: controller, controlled process, control actions and feedback.',
      'What feedback does the refund agent get after it asks the payments tool to pay? What if that feedback is lost?'],
    ['Unsafe control actions, four ways', 'Find the unsafe control actions with four questions.',
      'For each control action ask whether it is unsafe when not provided, when provided, when provided too early, too late or in the wrong order, and when stopped too soon or applied too long, because each answer is a candidate hazard.',
      'These four types are the categories STPA uses for unsafe control actions (not re-read). For the action "issue a refund": not issuing a valid refund is a harm, issuing a duplicate is a hazard, issuing before the order is verified is a timing hazard, and stopping a batch half-way leaves money in an inconsistent state (inference).',
      'Write a table of at least five unsafe control actions starting | U1 |, each with the action, the type, the hazard and the constraint that prevents it.',
      'Which of the four types is "the agent keeps retrying a payment after the customer cancelled"?'],
    ['Safe state and stop conditions', 'Define where the system goes when something is wrong.',
      'For every high-consequence action define a safe state, the condition that triggers it, who can trigger it and how long it takes, because an emergency stop nobody has tested is a hope.',
      'A safe state for a payment agent might be: no new payments, queued payments held for review, existing records unchanged. The earlier lesson on action safety covers approvals, previews and the stop switch; this step records the safe state for each action (inference).',
      'For each high-consequence action write its safe state, the stop trigger, who can stop it and the time to reach the safe state.',
      'The stop switch halts the agent but queued payments still go out. What did the safe state miss?'],
    ['Security and safety can pull apart', 'Check each security control for the hazard it might create.',
      'Review each security control for a safety or availability hazard, because locking an account, blocking a path or denying by default can itself cause harm.',
      'STPA-Sec extends the method to security (Young and Leveson, 2014; not re-read). Examples: a default deny that blocks an emergency refund for a stranded customer, or an account lock during a customer’s urgent repair. The answer is to name the hazard and add a safe, audited exception (inference).',
      'Take three security controls from your dossier and for each write the hazard it could create and a mitigation.',
      'A new rule blocks all outbound payments when the fraud score is high. What hazard should you check for?']
  ],
  guide: [
    'Security analysis begins with an adversary. Hazard analysis begins with a loss, and it asks which system states lead to it. The shift matters for agents because many harms need no attacker: a retry that duplicates a payment, a stale permission, an agent that acts on out-of-date feedback. A platform that has only been analysed for attacks can still hurt people through its own normal operation.',
    'The control structure is the working diagram. Once you can see who sends which action and what feedback comes back, the four questions about unsafe actions are mechanical, and they find problems a threat list does not: an action that is harmless alone and harmful in a different order, a batch that can be stopped in the middle, feedback that arrives too late to matter. Each finding becomes a constraint, and each constraint becomes a control or a test somewhere else in your dossier.',
    'Safe states make the stop real. If you cannot say what the system looks like after a stop, you cannot test it, and you will find out during an incident. Keep the analysis short and tied to named actions. A page of unsafe control actions with a constraint each is far more useful than a long document, and it feeds directly into the safety case you will write in the next lesson.'
  ],
  case: 'Illustrative case. Tomas asks Mira whether the Quayside refund agent can hurt a customer even if nobody attacks it. She lists two losses: a customer is paid the wrong amount or twice, and a customer who needs a refund urgently cannot get one. She draws a control structure with the customer, the refund agent, the gateway, the approval service and the payments tool, and finds that the agent receives no confirmation when a payment is queued but not yet sent. Her unsafe control actions include: refund issued twice after a retry, refund issued before the order is verified, and a batch of 40 refunds stopped after 25 with no record of which are done. She adds constraints: an idempotency key per refund, verification before payment and a batch ledger. She defines the safe state as no new payments, queued ones held and records unchanged, reachable in under 60 seconds by the on-call engineer. A new rule that denies all payments when fraud risk is high would block an urgent refund, so she adds an audited manual path.',
  lab: {
    title: 'Run a hazard analysis for one agent action',
    intro: 'Choose one consequential action on your platform, or use the Quayside refund action. This is a written analysis on invented data. Mark invented numbers Illustrative.',
    tasks: [
      'Write three to five losses and, for each, the hazard states that lead to it.',
      'Draw the control structure as a table of controller, controlled process, control actions and feedback, and mark one place where feedback is missing, late or wrong.',
      'Write an unsafe-control-action table of at least five rows starting | U1 |, with columns action, type (not provided, provided, wrong timing or order, stopped too soon or too long), hazard and constraint.',
      'For each high-consequence action write the safe state, stop trigger, who can stop it and the time to reach it; then take three security controls from your dossier and name the hazard each could create and a mitigation.'
    ],
    evidence: 'Losses and hazards, a control-structure table, at least five unsafe control actions starting | U1 |, safe states with stop times, and three security controls checked for hazards.',
    model: '**Losses and hazards.** L1 a customer is paid the wrong amount or twice: hazards are a duplicate refund, a refund before verification, a changed amount. L2 a customer who needs a refund urgently cannot get one: hazards are a blanket deny, a stuck approval queue. L3 the platform loses track of money state: hazards are a half-finished batch and an unlogged payment.\n\n**Control structure.** Customer: asks for refund, sees status. Refund agent: sends refund requests to the gateway, receives allow or deny and payment status. Gateway: sends checks to the approval service and instructions to the payments tool, receives their results. Payments tool: moves money, returns confirmed, queued or failed. Missing feedback: when a payment is queued but not sent, the agent receives nothing and may retry.\n\n**Unsafe control actions.** | U1 | issue refund | provided | duplicate refund after a retry | idempotency key per refund | | U2 | issue refund | wrong timing | paid before the order is verified | verification precedes payment | | U3 | issue refund | not provided | valid urgent refund never issued | audited manual path, on-call escalation | | U4 | batch of 40 refunds | stopped too soon | 25 done, 15 not, no record | batch ledger and resume rule | | U5 | retry payment | applied too long | retried after the customer cancelled | cancel flag checked before each retry |.\n\n**Safe state.** For refunds: no new payments, queued payments held, records unchanged. Stop trigger: the stop switch or a duplicate-refund alert. Who: the on-call engineer. Time: under 60 seconds. **Security controls checked.** A default deny on high fraud risk could block an urgent refund: add an audited manual path. Account lock on suspected takeover could strand a customer in a repair: add a phone verification route. A shorter token lifetime could break a long batch: add a batch resume. Numbers are Illustrative.'
  },
  rubric: [
    ['Losses and hazards', 'Lists attacks only', 'Losses but no hazard states', 'Three to five losses, each with hazard states that lead to it'],
    ['Control structure', 'A boxes-and-arrows picture with no actions', 'Controllers and actions but no feedback', 'Controllers, actions and feedback, with a place where feedback is missing, late or wrong'],
    ['Unsafe control actions', 'A threat list', 'Some unsafe actions with no type or constraint', 'At least five rows covering the four types, each with a hazard and a constraint'],
    ['Safe state and side effects', 'Says "we can turn it off"', 'A stop switch with no safe state or time', 'Safe state, trigger, owner and time for each action, plus three security controls checked for hazards and mitigated']
  ],
  quiz: [
    ['A refund agent pays the same refund twice because of a retry, with no attacker involved. What is it?',
      ['A threat, because the payment loss is exactly the thing an adversary would want most.', 'A hazard that can lead to a loss, found by looking at normal operation as well as attacks.', 'A compliance finding, because it affects the accuracy of the financial ledger records.', 'A model error, which the model provider is responsible for fixing.'], 1,
      'A hazard is a system state that can lead to a loss. It needs no attacker, and it is found by analysing how the system is controlled.'],
    ['What does a control structure reveal that a threat list may not?',
      ['The list of suppliers involved, so each can be contacted after an incident.', 'The cost of each control, which helps decide which one to buy first.', 'Where feedback is missing, late or wrong, so a controller acts on a false picture.', 'The names of the attackers most likely to target the refund agent next year.'], 2,
      'Many hazards are controllers acting on missing or stale feedback, which a list of attacker goals does not show.'],
    ['Which of the four types is "the agent keeps retrying a payment after the customer cancelled"?',
      ['Applied too long, because the action continues after the situation has changed.', 'Not provided, because the cancel instruction was never sent to the agent.', 'Provided, because a payment is made that the customer did not want.', 'Provided too early, because the payment is sent before the order was packed.'], 0,
      'The retry continues beyond the time it was valid, which is the stopped too soon or applied too long type.'],
    ['The stop switch halts the agent but queued payments still go out. What was missing?',
      ['A faster agent, so that fewer payments are queued up when the stop arrives.', 'A longer review of each payment by a second person before the agent queues it.', 'A second stop switch placed beside the first for the same on-call engineer.', 'A safe state that also holds queued payments, with a tested time to reach it.'], 3,
      'A stop needs a safe state that covers side effects, with a trigger, an owner and a time to reach it, and it needs testing.'],
    ['A new rule denies all outbound payments when fraud risk is high. What should an analyst check?',
      ['Whether the rule can block an urgent legitimate refund, and what audited exception exists.', 'Whether the rule is written in the same policy language as all of the other policies.', 'Whether the fraud score is calculated by the same model that also handles refunds.', 'Whether the rule has been formally approved by the vendor of the fraud product.'], 0,
      'A security control can create a safety or availability hazard. Name it and add a safe, audited exception.']
  ],
  sources: [
    'Nancy Leveson and John Thomas, STPA Handbook, 2018: losses, hazards, control structures and the four unsafe-control-action types. Not re-read.',
    'Young and Leveson, An Integrated Approach to Safety and Security Based on Systems Theory, Communications of the ACM, 2014 (STPA-Sec). Not re-read.',
    'Research applying STPA to frontier AI and agents is current. One 2025 arXiv paper (2506.01782) was seen in search results on 2026-12-17: title only, not read.',
    'The refund-agent hazard tables, safe-state fields and the check of security controls for hazards are this course’s working method, labelled inference. The Quayside Repairs case, Mira, Tomas and all figures are invented and marked Illustrative.'
  ]
}
];
