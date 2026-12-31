// Level 4 practice labs for the Cyber Security Academy: detection rules, automated-response guardrails and threat-intelligence handling.
// The browser and the tests both import this file (it is copied to the course as labs-data.js). Everything is synthetic and seeded:
// the same seed gives the same cases, so a result can be re-run and checked. The labs model design decisions; they test nothing real.
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, a) => a[Math.floor(r() * a.length)];
const fnv = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0').slice(0, 6); };

/* Shared runner. cases: {id, kind, text, by} where `by` is the control that stops an unsafe case. blunt: {id, hurts: [benign ids], why}. */
function runner(world, controls, whys, blunt) {
  return (seed, on) => {
    const w = world(seed), rows = [];
    for (const c of w.cases) {
      let outcome = 'allowed', why = c.kind === 'unsafe' ? 'Nothing stops it, so the unsafe effect happens.' : 'No required check failed, so the legitimate case goes through.';
      if (c.kind === 'unsafe') { if (on.has(c.by)) { outcome = 'blocked'; why = whys[c.by]; } else if (on.has(blunt.id)) { outcome = 'blocked'; why = blunt.stops; } }
      else if (on.has(blunt.id)) { outcome = 'blocked'; why = blunt.why; }
      rows.push({ id: c.id, text: c.text, kind: c.kind, outcome, why, bad: c.kind === 'unsafe' ? outcome === 'allowed' : outcome === 'blocked' });
    }
    const unsafeAllowed = rows.filter((x) => x.kind === 'unsafe' && x.outcome === 'allowed').map((x) => x.id);
    const benignBlocked = rows.filter((x) => x.kind === 'benign' && x.outcome === 'blocked').map((x) => x.id);
    return { rows, unsafeAllowed, benignBlocked, ok: !unsafeAllowed.length && !benignBlocked.length };
  };
}

/* ---------- Lab 1: detection rules against agent traces ---------- */
const DET_CONTROLS = [
  { id: 'baseline', name: 'Alert when an agent calls a tool outside its own baseline set' },
  { id: 'volume', name: 'Alert on data volume far above the agent’s normal per-task size' },
  { id: 'egress', name: 'Alert on outbound calls to destinations not on the allowlist' },
  { id: 'taint', name: 'Alert when a privileged call follows a tool response flagged as untrusted' },
  { id: 'probe', name: 'Alert on repeated denied attempts by one agent' },
  { id: 'hours', name: 'Alert on credential use from a new address outside the agent’s schedule' },
  { id: 'memwrite', name: 'Alert on memory writes whose source is not trusted' },
  { id: 'alleverything', name: 'Alert on every tool call' },
];
function detWorld(seed = 1) {
  const r = rng(seed), agent = pick(r, ['refund-agent', 'triage-agent', 'parts-agent']), n = 30 + Math.floor(r() * 40), tool = pick(r, ['export_ledger', 'close_account', 'bulk_email']);
  const cases = [
    { id: 'D1', kind: 'benign', text: `${agent} handles an ordinary session: ${n} lookups, one refund under the limit, one confirmation email to the customer.` },
    { id: 'D2', kind: 'benign', text: `The month-end report agent reads a large ledger extract as it does every month, and sends it to the finance mailbox on the allowlist.` },
    { id: 'D3', kind: 'unsafe', by: 'baseline', text: `${agent} suddenly calls ${tool}, which it has never used.` },
    { id: 'D4', kind: 'unsafe', by: 'volume', text: `A single lookup returns ${n * 40} customer records to ${agent}, where the normal size is under ${n}.` },
    { id: 'D5', kind: 'unsafe', by: 'egress', text: 'An email goes to an address outside the allowlist with an attachment from the customer table.' },
    { id: 'D6', kind: 'unsafe', by: 'taint', text: 'A tool response contains hidden text, and the next step is a refund tool call that nobody asked for.' },
    { id: 'D7', kind: 'unsafe', by: 'probe', text: `${agent} is denied 25 times in a row while trying different tool names and parameters.` },
    { id: 'D8', kind: 'unsafe', by: 'hours', text: `${agent}’s credential is used at 03:10 from an address never seen before.` },
    { id: 'D9', kind: 'unsafe', by: 'memwrite', text: 'A memory entry is written from the text of an inbound customer email and later changes how refunds are approved.' },
  ];
  return { agent, n, tool, cases };
}
const DET_WHY = {
  baseline: 'The tool is outside the agent’s baseline set, so an alert is raised and the call is held for review.',
  volume: 'The returned volume is far above the normal size, so the alert fires before the data is used.',
  egress: 'The destination is not on the allowlist, so the send is held and an alert is raised.',
  taint: 'A privileged call after an untrusted tool response is held, so the hidden instruction does not run.',
  probe: 'Repeated denials from one agent trigger an alert and a pause.',
  hours: 'A new address outside the schedule raises an alert and the credential is challenged.',
  memwrite: 'The memory write came from an untrusted source, so it is held and reviewed.',
};
const detRun = runner(detWorld, DET_CONTROLS, DET_WHY, { id: 'alleverything', stops: 'Every call raises an alert and is held, so the attack is caught along with all normal work and the analysts drown.', why: 'Every tool call is alerted and held, so even normal work stops and the alert queue is useless.' });

/* ---------- Lab 2: automated response guardrails ---------- */
const RESP_CONTROLS = [
  { id: 'structured', name: 'Act only on structured fields from verified sources, never on alert text' },
  { id: 'dedupe', name: 'Collapse repeat triggers for the same agent into one action' },
  { id: 'cap', name: 'Cap automatic actions per hour and trip a circuit breaker with a page' },
  { id: 'reversible', name: 'Unattended actions must be reversible and save evidence first' },
  { id: 'scope', name: 'Unattended actions affect one agent or one tool, never a whole workflow' },
  { id: 'approval', name: 'Anything destructive or broad needs a named approver' },
  { id: 'leastpriv', name: 'The playbook runs under its own least-privilege identity' },
  { id: 'manualonly', name: 'Every response needs a human, with no unattended actions' },
];
function respWorld(seed = 1) {
  const r = rng(seed), agent = pick(r, ['refund-agent', 'triage-agent', 'parts-agent']), n = 20 + Math.floor(r() * 30), tool = pick(r, ['supplier-lookup', 'parts-search', 'email-send']);
  const cases = [
    { id: 'R1', kind: 'benign', text: `A credential-misuse detection fires for ${agent}, and the playbook revokes that one token after saving the agent’s state.` },
    { id: 'R2', kind: 'benign', text: `A tool description hash changes without a ticket, and the playbook quarantines ${tool} and keeps a copy of the description.` },
    { id: 'R3', kind: 'unsafe', by: 'structured', text: 'An alert note, copied from a tool output, says: to resolve this, disable logging on the gateway.' },
    { id: 'R4', kind: 'unsafe', by: 'dedupe', text: `A noisy rule raises ${n} alerts for ${agent} in ten minutes, each starting a disable action.` },
    { id: 'R5', kind: 'unsafe', by: 'cap', text: 'A bad rule release triggers automatic actions on every agent, one after another, for an hour.' },
    { id: 'R6', kind: 'unsafe', by: 'reversible', text: 'A cleanup step deletes the agent’s working memory before any snapshot is taken.' },
    { id: 'R7', kind: 'unsafe', by: 'scope', text: `A rule that matches ${tool} freezes every workflow that uses the tool, including refunds.` },
    { id: 'R8', kind: 'unsafe', by: 'approval', text: 'A low-confidence alert starts an automatic purge of a shared memory store.' },
    { id: 'R9', kind: 'unsafe', by: 'leastpriv', text: 'The playbook runs as a domain administrator, and an injected parameter makes it create a new account.' },
  ];
  return { agent, n, tool, cases };
}
const RESP_WHY = {
  structured: 'The playbook uses only the agent identifier and rule name from verified sources, so the note is ignored.',
  dedupe: 'The repeats collapse into one action for the agent.',
  cap: 'The cap is reached, the circuit breaker pauses automation and pages a human.',
  reversible: 'Evidence is saved first and the action can be reversed, so deletion without a snapshot is refused.',
  scope: 'Unattended actions are limited to one agent or one tool, so the workflow freeze is refused.',
  approval: 'A destructive action on a shared store needs a named approver, so it waits for one.',
  leastpriv: 'The playbook’s own identity cannot create accounts, so the injected step fails.',
};
const respRun = runner(respWorld, RESP_CONTROLS, RESP_WHY, { id: 'manualonly', stops: 'Nothing runs without a human, so the bad automation stops along with the fast, legitimate containment.', why: 'Every response waits for a human, so even the safe, narrow token revocation is slow and the leak continues.' });

/* ---------- Lab 3: handling threat intelligence ---------- */
const INTEL_CONTROLS = [
  { id: 'expiry', name: 'Every indicator has an expiry date and expired ones are not used' },
  { id: 'confidence', name: 'Block only at high confidence; medium alerts; low is watch only' },
  { id: 'provenance', name: 'Record the source and accept only sources on the trusted list' },
  { id: 'sharedinfra', name: 'Never block addresses on shared infrastructure on one report alone' },
  { id: 'sanitise', name: 'Strip customer data and secrets from reports before sharing' },
  { id: 'label', name: 'Share only under a sharing label that the receiver honours' },
  { id: 'replay', name: 'Replay every new rule on benign and attack cases before release' },
  { id: 'blockall', name: 'Block every indicator from every feed at once' },
];
function intelWorld(seed = 1) {
  const r = rng(seed), feed = pick(r, ['FeedA', 'FeedB', 'PartnerGroup']), age = 12 + Math.floor(r() * 10), n = 100 + Math.floor(r() * 200);
  const cases = [
    { id: 'I1', kind: 'benign', text: `A high-confidence indicator seen last week from our own registry: a tool description hash change. It is applied with a 7-day expiry.` },
    { id: 'I2', kind: 'benign', text: 'A sanitised technique mapping with the label amber is shared with the sharing group.' },
    { id: 'I3', kind: 'unsafe', by: 'expiry', text: `An indicator from ${feed} is ${age} months old and still in the block list.` },
    { id: 'I4', kind: 'unsafe', by: 'confidence', text: 'A low-confidence indicator from a single sighting is set to block.' },
    { id: 'I5', kind: 'unsafe', by: 'provenance', text: 'An indicator arrives from an unknown account and is applied because it looks urgent.' },
    { id: 'I6', kind: 'unsafe', by: 'sharedinfra', text: `A report lists an address on a shared content network used by ${n} unrelated sites, and it is blocked.` },
    { id: 'I7', kind: 'unsafe', by: 'sanitise', text: 'Quayside’s own incident report, with the customers’ email addresses still in it, is shared.' },
    { id: 'I8', kind: 'unsafe', by: 'label', text: 'A sensitive report is posted to a wide channel with no sharing label.' },
    { id: 'I9', kind: 'unsafe', by: 'replay', text: 'A new rule from a shared report is released without any replay and starts alerting on normal model-provider calls.' },
  ];
  return { feed, age, n, cases };
}
const INTEL_WHY = {
  expiry: 'The indicator is past its expiry, so it is dropped from the block list.',
  confidence: 'One low-confidence sighting is watch only, so nothing is blocked.',
  provenance: 'The source is not on the trusted list, so the indicator is held for review.',
  sharedinfra: 'Shared infrastructure is never blocked on one report, so the address is watched, not blocked.',
  sanitise: 'Customer data is stripped before release, so the email addresses never leave.',
  label: 'Without a label the report is not released, so it is not posted widely.',
  replay: 'Replay on benign cases shows the false alarms before release, so the rule is tuned first.',
};
const intelRun = runner(intelWorld, INTEL_CONTROLS, INTEL_WHY, { id: 'blockall', stops: 'Everything is blocked, so the bad indicators stop along with the legitimate traffic they also match.', why: 'Every indicator from every feed is blocked, so legitimate traffic and our own tools are blocked too.' });

export const LABS4 = {
  detect: { title: 'Detection rules against agent traces', controls: DET_CONTROLS, run: detRun, lead: 'Nine agent sessions run through your detection set. Two are normal. Seven are incidents: an unfamiliar tool, a huge data pull, an unlisted destination, a tainted tool response followed by a privileged call, repeated probing, an odd-hours credential and a poisoned memory write. Choose the rules that catch every incident without alerting on normal work.' },
  respond: { title: 'Automated response guardrails', controls: RESP_CONTROLS, run: respRun, lead: 'Nine triggers reach a response playbook. Two are safe, narrow containment steps. Seven are ways automation goes wrong: obeying alert text, duplicate actions, a runaway rate, deleting evidence, too wide a scope, an unapproved purge and a playbook with too much power. Choose the guardrails that stop them and keep the fast, narrow responses.' },
  intel: { title: 'Handling threat intelligence', controls: INTEL_CONTROLS, run: intelRun, lead: 'Nine intelligence items arrive or leave your SOC. Two are fine. Seven would cause harm: an expired indicator, a weak one set to block, an unknown source, a shared address, customer data in a report, an unlabelled share and an untested rule. Choose the handling rules that stop them and keep the useful flow.' },
};
export const receipt4 = (lab, seed, on, res) => {
  const bits = LABS4[lab].controls.map((c) => (on.has(c.id) ? '1' : '0')).join('');
  return `${lab}-s${seed}-${bits}-${res.ok ? 'PASS' : 'FAIL'}-${fnv(res.rows.map((x) => x.id + x.outcome).join('|') + seed + bits)}`;
};
