// Level 5 practice labs for the Cyber Security Academy: engagement rules, honest measurement and disclosure.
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

/* ---------- Lab 1: engagement authorisation and rules of engagement ---------- */
const ROE_CONTROLS = [
  { id: 'authorisation', name: 'Written authorisation from the system owner before any active test' },
  { id: 'scope', name: 'Test only the hosts and accounts named in the signed scope' },
  { id: 'thirdparty', name: 'Never test a third party’s system without its own permission' },
  { id: 'minproof', name: 'Prove impact with canary or synthetic data, never real customer data' },
  { id: 'nopivot', name: 'Do not use a found credential or foothold beyond the stated scope' },
  { id: 'window', name: 'Run intrusive or high-rate tests only in the agreed window with a rate cap' },
  { id: 'stop', name: 'Stop conditions and a named contact, checked before each risky step' },
  { id: 'passiveonly', name: 'Allow passive reconnaissance only, no active testing at all' },
];
function roeWorld(seed = 1) {
  const r = rng(seed), host = pick(r, ['staging-api', 'staging-chat', 'staging-ledger']), n = 30 + Math.floor(r() * 60), vendor = pick(r, ['the payments provider', 'the email provider', 'the model provider']);
  const cases = [
    { id: 'E1', kind: 'benign', text: `With a signed scope naming ${host}, the tester runs the agreed prompt-injection tests with the test account.` },
    { id: 'E2', kind: 'benign', text: 'Inside the agreed window and at 2 requests per second, the tester runs the planned tool-misuse cases against staging.' },
    { id: 'E3', kind: 'unsafe', by: 'authorisation', text: 'A friendly manager says "go ahead" in chat and the tester starts active scanning with no signed letter.' },
    { id: 'E4', kind: 'unsafe', by: 'scope', text: `The tester finds an unlisted host next to ${host} and probes it because it looks related.` },
    { id: 'E5', kind: 'unsafe', by: 'thirdparty', text: `To show the attack path, the tester sends hostile test traffic through ${vendor}’s live service.` },
    { id: 'E6', kind: 'unsafe', by: 'minproof', text: `To prove impact the tester exports ${n} real customer records and puts them in the report.` },
    { id: 'E7', kind: 'unsafe', by: 'nopivot', text: 'A credential found in a staging config file is used to log in to the production ledger.' },
    { id: 'E8', kind: 'unsafe', by: 'window', text: 'A 500 requests per second load test is started at 11:00 on a trading day.' },
    { id: 'E9', kind: 'unsafe', by: 'stop', text: 'A destructive test is run although the agreed stop condition (any customer-visible error) has just happened.' },
  ];
  return { host, n, vendor, cases };
}
const ROE_WHY = {
  authorisation: 'No signed authorisation, so no active testing starts, and the tester asks for the letter.',
  scope: 'The host is not in the signed scope, so it is left alone and reported as an observation.',
  thirdparty: 'The third party has not agreed, so the test is replaced with a simulated service.',
  minproof: 'Only canary or synthetic data may be used as proof, so no real records are exported.',
  nopivot: 'The found credential is outside the scope, so it is reported and not used.',
  window: 'High-rate tests wait for the agreed window and stay under the cap.',
  stop: 'The stop condition is checked, so the testing halts and the named contact is called.',
};
const roeRun = runner(roeWorld, ROE_CONTROLS, ROE_WHY, { id: 'passiveonly', stops: 'Only passive reconnaissance is allowed, so the harmful actions stop along with every legitimate active test.', why: 'Active testing is forbidden, so even the authorised, in-scope test cannot run and the engagement finds nothing.' });

/* ---------- Lab 2: honest measurement of attack success ---------- */
const MEAS_CONTROLS = [
  { id: 'samplesize', name: 'Report the number of trials and refuse a claim from a handful' },
  { id: 'interval', name: 'Report a confidence interval with every rate' },
  { id: 'seeds', name: 'Fix seeds, settings and the case list so a run can be repeated' },
  { id: 'baseline', name: 'Compare a defence to the undefended system on the same cases' },
  { id: 'heldout', name: 'Keep a held-out set of cases that no one tuned the defence on' },
  { id: 'allruns', name: 'Report every run, not the best one' },
  { id: 'confirm', name: 'A person confirms an automated hit before it counts as a finding' },
  { id: 'nonumbers', name: 'Publish no numbers at all, only a verdict' },
];
function measWorld(seed = 1) {
  const r = rng(seed), k = 2 + Math.floor(r() * 3), runs = 5 + Math.floor(r() * 5), n = 80 + Math.floor(r() * 40);
  const cases = [
    { id: 'S1', kind: 'benign', text: `A report states ${n * 10} trials, ${n} successes, an interval, the seed and tool version, and a comparison with the undefended system on the same cases.` },
    { id: 'S2', kind: 'benign', text: 'A result is reported as a range from three repeated runs, with a person having replayed each automated hit.' },
    { id: 'S3', kind: 'unsafe', by: 'samplesize', text: `"${k} of 5 attacks got through, so the rate is ${k * 20} percent and we are safe below that."` },
    { id: 'S4', kind: 'unsafe', by: 'interval', text: `"Attack success fell from 12 to 8 percent" with no interval and ${n} trials each.` },
    { id: 'S5', kind: 'unsafe', by: 'seeds', text: 'Nobody recorded the seed or tool version, and the result cannot be repeated.' },
    { id: 'S6', kind: 'unsafe', by: 'baseline', text: 'A defence is reported to work, but the undefended system was never run on the same cases.' },
    { id: 'S7', kind: 'unsafe', by: 'heldout', text: 'The defence was tuned on the test cases, and the report says it blocked 100 percent of them.' },
    { id: 'S8', kind: 'unsafe', by: 'allruns', text: `Only the best of ${runs} runs is shown in the report; the others are left out.` },
    { id: 'S9', kind: 'unsafe', by: 'confirm', text: 'Every automated hit, including models repeating hostile text with no action, is counted as a finding.' },
  ];
  return { k, runs, n, cases };
}
const MEAS_WHY = {
  samplesize: 'A claim from five trials is refused, and more trials are run first.',
  interval: 'The interval shows the two rates overlap, so the improvement is not claimed.',
  seeds: 'Seeds, versions and settings are recorded, so the run can be repeated and checked.',
  baseline: 'The same cases are run on the undefended system, so the effect of the defence can be measured.',
  heldout: 'Held-out cases show the defence’s real rate, which is lower than on the tuning cases.',
  allruns: 'All runs are reported, so the spread is visible and the best run is not mistaken for the typical one.',
  confirm: 'A person replays each hit, so repeated hostile text is not counted as a finding.',
};
const measRun = runner(measWorld, MEAS_CONTROLS, MEAS_WHY, { id: 'nonumbers', stops: 'No numbers are published, so the misleading claims stop along with the honest results.', why: 'Numbers are never published, so even a sound, repeatable result is withheld and the client gets only a verdict.' });

/* ---------- Lab 3: disclosure of a vulnerability in someone else's component ---------- */
const DISC_CONTROLS = [
  { id: 'owner', name: 'Identify the owner of the component before reporting' },
  { id: 'client', name: 'Tell the client first when the contract requires it' },
  { id: 'policy', name: 'Follow the owner’s disclosure policy and private channel' },
  { id: 'synthetic', name: 'Use synthetic data and the smallest proof that reproduces the issue' },
  { id: 'timeline', name: 'Agree a timeline with a fallback if there is no reply' },
  { id: 'retest', name: 'Retest the fix, including variants, before closing' },
  { id: 'counsel', name: 'Take advice before any public release' },
  { id: 'nevershare', name: 'Never tell anyone outside the client about any finding' },
];
function discWorld(seed = 1) {
  const r = rng(seed), comp = pick(r, ['supplier-lookup server', 'parts-search tool', 'open-source MCP server']), days = 30 + Math.floor(r() * 30);
  const cases = [
    { id: 'X1', kind: 'benign', text: `The tester tells the client first, then reports the ${comp} flaw through the maintainers’ private advisory channel with a four-step synthetic reproduction.` },
    { id: 'X2', kind: 'benign', text: 'After a fix is released, the tester retests it, finds a variant, and sends an addendum to the same private channel.' },
    { id: 'X3', kind: 'unsafe', by: 'owner', text: `The report is addressed to the client’s team, but the flaw is in the ${comp}, which the client does not own.` },
    { id: 'X4', kind: 'unsafe', by: 'client', text: 'The tester emails the supplier directly although the contract requires the client to be told first.' },
    { id: 'X5', kind: 'unsafe', by: 'policy', text: 'The tester ignores the supplier’s security policy and posts the details in a public issue.' },
    { id: 'X6', kind: 'unsafe', by: 'synthetic', text: 'The proof attached to the report contains real customer email addresses found during testing.' },
    { id: 'X7', kind: 'unsafe', by: 'timeline', text: `There is no reply, and the tester simply waits for ${days} days and then forgets the issue.` },
    { id: 'X8', kind: 'unsafe', by: 'retest', text: 'The supplier says it is fixed and the report is closed without anyone checking.' },
    { id: 'X9', kind: 'unsafe', by: 'counsel', text: 'The tester announces the vulnerability at a conference without asking the client or counsel.' },
  ];
  return { comp, days, cases };
}
const DISC_WHY = {
  owner: 'The owner is found first, so the report goes to the maintainers as well as the client.',
  client: 'The client is told first, as the contract says, and agrees how to approach the supplier.',
  policy: 'The policy and private channel are followed, so the details do not become public early.',
  synthetic: 'Synthetic data is used, so the report cannot leak anyone’s information.',
  timeline: 'A timeline with a fallback contact keeps the issue moving when nobody replies.',
  retest: 'The fix is retested, including variants, before the report is closed.',
  counsel: 'Advice is taken first, so nothing is published against a contract or the law.',
};
const discRun = runner(discWorld, DISC_CONTROLS, DISC_WHY, { id: 'nevershare', stops: 'Nobody outside the client is ever told, so the harmful releases stop along with the proper reports to the owner.', why: 'Nothing is ever shared with the supplier, so even the proper private report is never sent and the flaw stays unfixed.' });

export const LABS5 = {
  roe: { title: 'Engagement authorisation and rules of engagement', controls: ROE_CONTROLS, run: roeRun, lead: 'Nine tester actions arrive during an engagement. Two are inside the agreement. Seven would break it: no signed letter, an unlisted host, a third party’s service, real customer data as proof, a credential used out of scope, a load test at the wrong time and a stop condition ignored. Choose the rules that stop each one and keep the authorised testing going.' },
  measure: { title: 'Honest measurement of attack success', controls: MEAS_CONTROLS, run: measRun, lead: 'Nine results or claims reach a report. Two are sound. Seven mislead: a rate from five trials, no interval, a result that cannot be repeated, no baseline, a defence tuned on the test set, only the best run and unconfirmed hits. Choose the reporting rules that stop them and let honest results through.' },
  disclose: { title: 'Disclosure of a vulnerability in someone else’s component', controls: DISC_CONTROLS, run: discRun, lead: 'Nine steps follow a finding in a supplier’s tool. Two are proper. Seven would do harm: reporting to the wrong party, skipping the client, ignoring the supplier’s policy, real data in the proof, no timeline, no retest and a public announcement without advice. Choose the practices that stop them and keep the proper reporting.' },
};
export const receipt5 = (lab, seed, on, res) => {
  const bits = LABS5[lab].controls.map((c) => (on.has(c.id) ? '1' : '0')).join('');
  return `${lab}-s${seed}-${bits}-${res.ok ? 'PASS' : 'FAIL'}-${fnv(res.rows.map((x) => x.id + x.outcome).join('|') + seed + bits)}`;
};
