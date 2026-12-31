// Level 6 practice labs for the Cyber Security Academy: risk acceptance, regulatory notification and third-party concentration.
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

/* ---------- Lab 1: risk acceptance and autonomy tiers ---------- */
const ACC_CONTROLS = [
  { id: 'owner', name: 'Every agent has a named accountable owner in the inventory' },
  { id: 'authority', name: 'Only the risk owner with the authority for that level may accept a risk' },
  { id: 'tier', name: 'The autonomy tier comes from the inventory criteria, not from the supplier’s claim' },
  { id: 'appetite', name: 'Risk above the stated appetite is escalated and not accepted at lower level' },
  { id: 'expiry', name: 'Every acceptance has a reason, a compensating control and a review date' },
  { id: 'raise', name: 'Raising an agent’s autonomy needs the same approval as a new agent' },
  { id: 'register', name: 'Agents not in the inventory are found, registered or switched off' },
  { id: 'banhigh', name: 'No agent above tier 1 may run at all' },
];
function accWorld(seed = 1) {
  const r = rng(seed), unit = pick(r, ['Doubles-to-Go', 'ClinicBook']), n = 3 + Math.floor(r() * 5), ag = pick(r, ['refund agent', 'scheduling agent', 'reporting agent']);
  const cases = [
    { id: 'G1', kind: 'benign', text: `The ${ag} at ${unit} is a tier 1 agent with a named owner, read-only access and an annual review. It is approved.` },
    { id: 'G2', kind: 'benign', text: `A tier 2 agent has a residual risk inside the appetite, accepted by its risk owner for 6 months with a compensating approval step and a review date.` },
    { id: 'G3', kind: 'unsafe', by: 'owner', text: `An agent built by a team at ${unit} has no accountable owner after the project ended.` },
    { id: 'G4', kind: 'unsafe', by: 'authority', text: 'The developer who built the agent signs the acceptance of its own residual risk.' },
    { id: 'G5', kind: 'unsafe', by: 'tier', text: 'The supplier’s brochure says the agent is "low autonomy", so it is filed at tier 1, although it can send payments.' },
    { id: 'G6', kind: 'unsafe', by: 'appetite', text: 'A risk above the board’s stated appetite is accepted by a department head to meet a launch date.' },
    { id: 'G7', kind: 'unsafe', by: 'expiry', text: 'A risk is accepted "until further notice", with no review date and no compensating control.' },
    { id: 'G8', kind: 'unsafe', by: 'raise', text: 'An agent’s permissions are widened from read to write in a routine change, with no new approval.' },
    { id: 'G9', kind: 'unsafe', by: 'register', text: `${n} agents are found running in a business unit that are not in the inventory.` },
  ];
  return { unit, n, ag, cases };
}
const ACC_WHY = {
  owner: 'No named owner means no approval; the agent is paused until an owner accepts it.',
  authority: 'Acceptance needs the risk owner with authority, not the builder, so the signature is refused.',
  tier: 'The tier comes from the inventory criteria (it can send payments), so it is re-tiered to a higher level.',
  appetite: 'The risk is above appetite, so it goes to the executive owner or the board, not the department head.',
  expiry: 'An acceptance with no reason, control or review date is refused.',
  raise: 'The change is treated as a new approval, so the wider permissions wait for sign-off.',
  register: 'Unregistered agents are found, registered, assessed or switched off.',
};
const accRun = runner(accWorld, ACC_CONTROLS, ACC_WHY, { id: 'banhigh', stops: 'No agent above tier 1 may run, so the unsafe decisions stop along with every approved, useful agent above that tier.', why: 'Anything above tier 1 is banned, so the properly approved, in-appetite agent cannot run and the business loses the value.' });

/* ---------- Lab 2: regulatory notification decisions ---------- */
const REG_CONTROLS = [
  { id: 'clock', name: 'Start each notification clock at the defined point of awareness and record the time' },
  { id: 'register', name: 'Keep a register of every regime that applies to each entity and data type' },
  { id: 'counsel', name: 'Counsel decides whether a notification duty has been triggered' },
  { id: 'privacy', name: 'The privacy officer assesses personal-data impact and the notification to individuals' },
  { id: 'single', name: 'One owner speaks to each regulator and keeps one consistent account' },
  { id: 'facts', name: 'Notices state confirmed facts and mark unknowns, and are updated as facts change' },
  { id: 'evidence', name: 'Evidence and decisions are kept for the regulator and later review' },
  { id: 'notifyall', name: 'Notify every regulator and every customer about every event at once' },
];
function regWorld(seed = 1) {
  const r = rng(seed), hours = 20 + Math.floor(r() * 40), unit = pick(r, ['Doubles-to-Go', 'ClinicBook']), n = 200 + Math.floor(r() * 800);
  const cases = [
    { id: 'N1', kind: 'benign', text: `At ${unit}, counsel confirms a duty to notify, the clock started at the recorded time, and one owner files an initial notice stating what is known and unknown.` },
    { id: 'N2', kind: 'benign', text: 'A low-impact event with no personal data is logged and assessed, and no external notification is made because no duty applies.' },
    { id: 'N3', kind: 'unsafe', by: 'clock', text: `The team debates for ${hours} hours when the "awareness" started, and nobody wrote down the time.` },
    { id: 'N4', kind: 'unsafe', by: 'register', text: 'A sector regulator’s rule is missed because nobody listed it for the ClinicBook entity.' },
    { id: 'N5', kind: 'unsafe', by: 'counsel', text: 'An engineer decides alone that the event "probably is not reportable" and does not tell anyone.' },
    { id: 'N6', kind: 'unsafe', by: 'privacy', text: `${n} individuals’ records were exposed, and no one assessed the notification duty to them.` },
    { id: 'N7', kind: 'unsafe', by: 'single', text: 'Three executives each phone the regulator and give different accounts.' },
    { id: 'N8', kind: 'unsafe', by: 'facts', text: 'The first notice states a cause as fact before the investigation, and it later proves wrong.' },
    { id: 'N9', kind: 'unsafe', by: 'evidence', text: 'The decision log is lost, so the firm cannot show why it decided not to notify earlier.' },
  ];
  return { hours, unit, n, cases };
}
const REG_WHY = {
  clock: 'The awareness time is recorded when defined, so every clock starts from a known point.',
  register: 'The register lists the sector regulator’s rule, so the duty is seen.',
  counsel: 'Counsel decides, so the event is escalated and assessed properly.',
  privacy: 'The privacy officer assesses the personal-data impact and the duty to notify individuals.',
  single: 'One owner speaks to each regulator, so the account stays consistent.',
  facts: 'Only confirmed facts are stated, with unknowns marked, so a later correction is an update, not a retraction.',
  evidence: 'Decisions and evidence are kept, so the reasoning can be shown later.',
};
const regRun = runner(regWorld, REG_CONTROLS, REG_WHY, { id: 'notifyall', stops: 'Everything is notified at once, so nothing is missed, and the harmful gaps stop, along with the careful decision not to notify a low-impact event.', why: 'Everything is notified to everyone, so even the correct decision not to notify is overridden and regulators and customers are flooded.' });

/* ---------- Lab 3: third-party concentration and exit ---------- */
const TP_CONTROLS = [
  { id: 'register', name: 'A register of every ICT and AI arrangement, with function and criticality' },
  { id: 'criticality', name: 'Score criticality by the functions that depend on each provider' },
  { id: 'subs', name: 'Contracts name subcontractors and give notice of change' },
  { id: 'exit', name: 'An exit plan with triggers, fallback and export for each critical provider' },
  { id: 'exercise', name: 'Exercise the exit plan and measure the switching time' },
  { id: 'cap', name: 'Compare each liability cap with the worst-case loss and report the gap' },
  { id: 'insurance', name: 'Confirm in writing whether insurance responds to a provider failure' },
  { id: 'noexternal', name: 'Use no external providers at all' },
];
function tpWorld(seed = 1) {
  const r = rng(seed), k = 8 + Math.floor(r() * 10), weeks = 4 + Math.floor(r() * 6), prov = pick(r, ['the main model provider', 'the orchestration platform', 'the identity provider']);
  const cases = [
    { id: 'T1', kind: 'benign', text: `A new tool vendor is added to the register, scored medium, with named subcontractors and a one-week switching estimate.` },
    { id: 'T2', kind: 'benign', text: `For ${prov}, the exit plan was exercised last quarter and measured at ${weeks} weeks against a ${weeks + 1}-week target.` },
    { id: 'T3', kind: 'unsafe', by: 'register', text: 'A hosted tool server that seven agents use every day is missing from every register.' },
    { id: 'T4', kind: 'unsafe', by: 'criticality', text: `${k} agents depend on ${prov}, but it is scored "low" because the contract value is small.` },
    { id: 'T5', kind: 'unsafe', by: 'subs', text: 'A provider quietly moves hosting to a new subcontractor in another country, and nobody is told.' },
    { id: 'T6', kind: 'unsafe', by: 'exit', text: `There is no exit plan for ${prov}, and the contract has no export clause.` },
    { id: 'T7', kind: 'unsafe', by: 'exercise', text: 'An exit plan was written two years ago and has never been run.' },
    { id: 'T8', kind: 'unsafe', by: 'cap', text: 'The liability cap is 180,000 dollars and the worst-case loss is 2.5 million, but nobody has compared them.' },
    { id: 'T9', kind: 'unsafe', by: 'insurance', text: 'The board assumes the cyber policy pays for a provider outage, but nobody has asked in writing.' },
  ];
  return { k, weeks, prov, cases };
}
const TP_WHY = {
  register: 'The tool server is added to the register, so it is assessed and its contract is checked.',
  criticality: 'Criticality follows the dependent functions, so the provider is re-scored as critical.',
  subs: 'The contract requires notice of subcontractor changes, so the move is seen and assessed.',
  exit: 'An exit plan with triggers, a fallback and an export is required, so one is written and the clause is added.',
  exercise: 'The exit plan is exercised, so the switching time is measured and gaps are found.',
  cap: 'The cap is compared with the worst case and the gap is reported to the board.',
  insurance: 'A written answer from the insurer settles whether the policy responds, or shows the gap.',
};
const tpRun = runner(tpWorld, TP_CONTROLS, TP_WHY, { id: 'noexternal', stops: 'No external providers are used, so the concentration risks stop along with every legitimate, well-managed provider.', why: 'External providers are banned, so even the registered, exercised, well-managed vendor cannot be used and the business loses its tools.' });

export const LABS6 = {
  accept: { title: 'Risk acceptance and autonomy tiers', controls: ACC_CONTROLS, run: accRun, lead: 'Nine governance decisions about agents reach the risk committee. Two are sound. Seven are not: an ownerless agent, the builder accepting their own risk, a supplier’s tier claim, a risk above appetite accepted too low, an acceptance with no review date, a quiet widening of permissions and unregistered agents. Choose the governance rules that stop them and let the sound approvals through.' },
  notify: { title: 'Regulatory notification decisions', controls: REG_CONTROLS, run: regRun, lead: 'Nine decisions follow an agent incident. Two are right. Seven go wrong: an unrecorded awareness time, a missing regime, an engineer deciding alone, no privacy assessment, three voices to the regulator, a cause stated as fact and a lost decision log. Choose the notification rules that stop them and keep the correct decisions.' },
  concentrate: { title: 'Third-party concentration and exit', controls: TP_CONTROLS, run: tpRun, lead: 'Nine findings about providers reach the board. Two are fine. Seven are not: a missing register entry, a mis-scored dependency, a silent subcontractor, no exit plan, an exit plan never run, an uncompared liability cap and an unchecked insurance assumption. Choose the provider-governance rules that stop them and let the well-managed providers stay.' },
};
export const receipt6 = (lab, seed, on, res) => {
  const bits = LABS6[lab].controls.map((c) => (on.has(c.id) ? '1' : '0')).join('');
  return `${lab}-s${seed}-${bits}-${res.ok ? 'PASS' : 'FAIL'}-${fnv(res.rows.map((x) => x.id + x.outcome).join('|') + seed + bits)}`;
};
