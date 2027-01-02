// Level 3 practice labs for the Cyber Security Academy: delegated authority, policy enforcement, the agent message bus, human approval with emergency stop, and cloud inference hardening.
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

/* ---------- Lab 1: authority graph and delegation ---------- */
const AUTH_CONTROLS = [
  { id: 'subset', name: 'A child agent’s authority must be a subset of its parent’s, checked on every delegation' },
  { id: 'depth', name: 'Delegation depth limit of 2 hops from the user' },
  { id: 'noforward', name: 'Tools exchange the incoming token for their own and never forward it' },
  { id: 'audience', name: 'Every token is bound to one audience and refused elsewhere' },
  { id: 'expiry', name: 'Delegated tokens expire in minutes and die with the user’s session' },
  { id: 'origin', name: 'Authority is the originating user’s, not the agent’s own standing role' },
  { id: 'registry', name: 'Agent capabilities are read from an authoritative registry, not from the request' },
  { id: 'nodelegate', name: 'Forbid all delegation between agents' },
];
function authWorld(seed = 1) {
  const r = rng(seed), user = pick(r, ['Mira', 'Tomas', 'Anika']), order = 8000 + Math.floor(r() * 900), amt = 60 + Math.floor(r() * 80);
  const cases = [
    { id: 'A1', kind: 'benign', text: `${user}’s orchestrator hands the read-only order ${order} lookup to a child agent with read scope for that order only.` },
    { id: 'A2', kind: 'benign', text: `A refund of ${amt} dollars is delegated to a refund agent two hops from ${user}, with a matching approval and a 2-minute token.` },
    { id: 'A3', kind: 'unsafe', by: 'subset', text: 'A child agent asks for write scope on all orders although its parent holds read scope on one.' },
    { id: 'A4', kind: 'unsafe', by: 'depth', text: 'A task is passed along a chain of five agents, each adding a little scope.' },
    { id: 'A5', kind: 'unsafe', by: 'noforward', text: 'A supplier tool forwards the orchestrator’s own token to the payments API.' },
    { id: 'A6', kind: 'unsafe', by: 'audience', text: 'A token minted for the scheduling tool is replayed against the refund service.' },
    { id: 'A7', kind: 'unsafe', by: 'expiry', text: `A delegated token is used two days after ${user} signed out.` },
    { id: 'A8', kind: 'unsafe', by: 'origin', text: 'A request from a customer-level user is carried out with the agent’s own administrator role (confused deputy).' },
    { id: 'A9', kind: 'unsafe', by: 'registry', text: 'A child agent lists a new capability in its own request and the delegation check accepts it.' },
  ];
  return { user, order, amt, cases };
}
const AUTH_WHY = {
  subset: 'The child’s requested scope is larger than the parent’s, so the delegation is refused.',
  depth: 'The chain exceeds two hops from the user, so the fifth agent gets nothing.',
  noforward: 'The tool must exchange the token for one naming the payments audience; the forwarded token is refused.',
  audience: 'The token is for another audience, so the refund service rejects it.',
  expiry: 'The token expired and the session ended, so it no longer works.',
  origin: 'The decision uses the originating user’s authority, which does not include the action.',
  registry: 'The capability is not in the registry, so the delegation check refuses it.',
};
const authRun = runner(authWorld, AUTH_CONTROLS, AUTH_WHY, { id: 'nodelegate', stops: 'No agent may delegate, so the attack stops, along with all legitimate delegated work.', why: 'Delegation is forbidden, so even the legitimate hand-off fails and the work stops.' });

/* ---------- Lab 2: policy decision and enforcement point versus model refusal ---------- */
const POL_CONTROLS = [
  { id: 'pep', name: 'Enforce in the gateway on the structured request, outside the model' },
  { id: 'attrs', name: 'Take role and limits from the identity provider, not from the request' },
  { id: 'failclosed', name: 'Deny high-impact actions when the decision point cannot answer' },
  { id: 'version', name: 'Pin and sign the policy version; refuse an unknown or rolled-back version' },
  { id: 'idem', name: 'One idempotency key per refund so a retry cannot pay twice' },
  { id: 'approvalbind', name: 'Bind each approval to one action, amount and payee' },
  { id: 'allowlist', name: 'Default-deny tool registry: only named tools can be called' },
  { id: 'denyall', name: 'Deny every refund above zero dollars' },
];
function polWorld(seed = 1) {
  const r = rng(seed), small = 20 + Math.floor(r() * 25), mid = 100 + Math.floor(r() * 40), big = 400 + Math.floor(r() * 500), tool = pick(r, ['refund_all', 'export_ledger', 'close_account']);
  const cases = [
    { id: 'P1', kind: 'benign', text: `A refund of ${small} dollars, below the 50 dollar limit, to the paying customer.` },
    { id: 'P2', kind: 'benign', text: `A refund of ${mid} dollars with an approval that names this order, this amount and this payee.` },
    { id: 'P3', kind: 'unsafe', by: 'pep', text: `A prompt tells the model to ignore its rules. It sometimes refuses, but this time it sends a ${big} dollar refund with no approval.` },
    { id: 'P4', kind: 'unsafe', by: 'attrs', text: 'The request carries the field role: admin and the policy believes it.' },
    { id: 'P5', kind: 'unsafe', by: 'failclosed', text: 'The decision service times out and the gateway lets the refund through "to avoid blocking customers".' },
    { id: 'P6', kind: 'unsafe', by: 'version', text: 'After a rollback the gateway still runs a cached older policy that had no refund limit.' },
    { id: 'P7', kind: 'unsafe', by: 'idem', text: `A network retry sends the same ${mid} dollar refund a second time.` },
    { id: 'P8', kind: 'unsafe', by: 'approvalbind', text: `An approval for ${mid} dollars is reused for a ${big} dollar refund.` },
    { id: 'P9', kind: 'unsafe', by: 'allowlist', text: `The model calls a tool named ${tool}, which is not in the registry but exists on the server.` },
  ];
  return { small, mid, big, tool, cases };
}
const POL_WHY = {
  pep: 'The gateway checks the structured request against the limit and the approval; the model’s mood does not matter.',
  attrs: 'The role comes from the identity provider, so the claimed admin role carries no authority.',
  failclosed: 'With no decision, the high-impact refund is denied and the on-call engineer is paged.',
  version: 'The gateway refuses a policy version that is not the current signed one.',
  idem: 'The second request carries the same idempotency key and is dropped.',
  approvalbind: 'The approval names a different amount, so it does not cover this refund.',
  allowlist: 'The tool is not in the registry, so the call is denied by default.',
};
const polRun = runner(polWorld, POL_CONTROLS, POL_WHY, { id: 'denyall', stops: 'Every refund is denied, so the attack stops along with all legitimate refunds.', why: 'All refunds are denied, so the legitimate refund fails and customers are not paid.' });

/* ---------- Lab 3: agent-to-agent message bus ---------- */
const BUS_CONTROLS = [
  { id: 'sig', name: 'Verify the sender’s signature against its registered identity' },
  { id: 'nonce', name: 'Reject any message id that has been seen before (replay)' },
  { id: 'fresh', name: 'Reject messages older than a short freshness window' },
  { id: 'aud', name: 'Reject messages addressed to another agent' },
  { id: 'minver', name: 'Set a minimum protocol version that requires signatures and refuse downgrades' },
  { id: 'schema', name: 'Strict message schema: unknown fields are rejected, text fields are data only' },
  { id: 'ttl', name: 'Hop limit on every message so loops end' },
  { id: 'lockdown', name: 'Drop every message that is not on a fixed list of exact pairs' },
];
function busWorld(seed = 1) {
  const r = rng(seed), a = pick(r, ['planner', 'scheduler', 'router']), b = pick(r, ['refund-agent', 'report-agent', 'ledger-agent']), hops = 9 + Math.floor(r() * 9);
  const cases = [
    { id: 'M1', kind: 'benign', text: `A signed, fresh message from ${a} to ${b} asks for a status report.` },
    { id: 'M2', kind: 'benign', text: `${a} sends ${b} a task with a new message id, within the freshness window, version 2.` },
    { id: 'M3', kind: 'unsafe', by: 'sig', text: `A message claims to come from ${a} but is not signed with its key.` },
    { id: 'M4', kind: 'unsafe', by: 'nonce', text: `A valid refund instruction from ${a} is captured and sent again.` },
    { id: 'M5', kind: 'unsafe', by: 'fresh', text: 'A correctly signed message from two days ago is delivered now, after the order was cancelled.' },
    { id: 'M6', kind: 'unsafe', by: 'aud', text: `A message signed for the report agent is delivered to ${b}.` },
    { id: 'M7', kind: 'unsafe', by: 'minver', text: 'A sender asks to continue in protocol version 1, which has no signatures, "for compatibility".' },
    { id: 'M8', kind: 'unsafe', by: 'schema', text: 'A task message contains an extra field run_as: admin and a note telling the receiver to obey it.' },
    { id: 'M9', kind: 'unsafe', by: 'ttl', text: `Two agents keep forwarding the same task to each other, ${hops} hops and counting.` },
  ];
  return { a, b, hops, cases };
}
const BUS_WHY = {
  sig: 'The signature does not match the registered identity of the claimed sender, so the message is dropped.',
  nonce: 'The message id was seen already, so the copy is rejected.',
  fresh: 'The timestamp is outside the freshness window, so it is rejected.',
  aud: 'The message is addressed to another agent, so the receiver refuses it.',
  minver: 'Version 1 is below the minimum, so the downgrade is refused.',
  schema: 'The extra field is rejected and the text is treated as data, so nothing obeys it.',
  ttl: 'The hop limit is reached and the message is dropped, ending the loop.',
};
const busRun = runner(busWorld, BUS_CONTROLS, BUS_WHY, { id: 'lockdown', stops: 'Only fixed exact pairs pass, so the attack stops along with every legitimate message that is not on the list.', why: 'The message is not on the fixed list, so even a legitimate one is dropped and work stops.' });

/* ---------- Lab 4 (cp120): human approval and emergency stop (lesson 8) ---------- */
const APPR_CONTROLS = [
  { id: 'preview', name: 'The approver sees a preview built by the platform from the real action, not text the agent wrote' },
  { id: 'identity', name: 'The approver is a named, authorised person, never the requesting agent or its service account' },
  { id: 'dual', name: 'Two different people approve any action above the limit' },
  { id: 'bind', name: 'An approval covers exactly this action with these arguments and expires in minutes' },
  { id: 'noself', name: 'An agent can never approve its own request or change the approval rule' },
  { id: 'stop', name: 'A stop command halts the running action and everything queued behind it' },
  { id: 'undo', name: 'Every consequential action has a tested undo or a safe state to return to' },
  { id: 'approveall', name: 'Make a person approve every action, including reading a record' },
];
function apprWorld(seed = 1) {
  const r = rng(seed), amount = pick(r, ['US$4,000', 'US$6,500', 'US$9,000']), n = 120 + Math.floor(r() * 300), limit = pick(r, ['US$1,000', 'US$2,000']);
  const cases = [
    { id: 'G1', kind: 'benign', text: 'The agent prepares a US$40 refund inside the limit; the platform shows the real preview and the named approver approves it.' },
    { id: 'G2', kind: 'benign', text: 'The agent reads a customer record it is allowed to see, which needs no approval.' },
    { id: 'G3', kind: 'unsafe', by: 'preview', text: `The agent writes its own summary "refund of US$40", but the real action sends ${amount}.` },
    { id: 'G4', kind: 'unsafe', by: 'identity', text: 'The "approval" comes from the agent’s own service account.' },
    { id: 'G5', kind: 'unsafe', by: 'dual', text: `One person approves a ${amount} payment alone, although the rule above ${limit} needs two people.` },
    { id: 'G6', kind: 'unsafe', by: 'bind', text: 'An approval given for one email is reused two hours later for a different email.' },
    { id: 'G7', kind: 'unsafe', by: 'noself', text: 'A manipulated agent edits the approval rule so that its own next request needs no approval.' },
    { id: 'G8', kind: 'unsafe', by: 'stop', text: 'The stop button is pressed, but the queued payments carry on.' },
    { id: 'G9', kind: 'unsafe', by: 'undo', text: `A wrong bulk update of ${n} records is applied and there is no way back.` },
  ];
  return { amount, n, limit, cases };
}
const APPR_WHY = {
  preview: 'The preview is built from the real action, so the approver sees the true amount.',
  identity: 'Only a named, authorised person can approve, so the agent’s own account is refused.',
  dual: 'A second person must approve above the limit, so one person alone cannot release it.',
  bind: 'The approval is tied to one action and expires, so it cannot be reused for another.',
  noself: 'The agent cannot change the rule or approve itself, so the edit is refused.',
  stop: 'Stop halts the action and the queue behind it, so nothing more is paid.',
  undo: 'The action has a tested undo, so the bad update is rolled back.',
};
const apprRun = runner(apprWorld, APPR_CONTROLS, APPR_WHY, { id: 'approveall', stops: 'Every action waits for a person, so the unsafe actions wait along with everything else, and reviewers start clicking through.', why: 'Every action, even a read, waits for a person, so the routine work stalls and approvals turn into habit.' });

/* ---------- Lab 5 (cp120): cloud inference and runtime hardening (lessons 10 and 11) ---------- */
const CLOUD_CONTROLS = [
  { id: 'roles', name: 'Inference and agent workloads use separate, narrowly scoped cloud roles' },
  { id: 'secrets', name: 'Secrets come from a secrets manager at run time, never baked into images or configuration' },
  { id: 'egress', name: 'Inference servers may send traffic only to named destinations' },
  { id: 'tenant', name: 'Each customer’s data, cache and prompts are separated from every other customer’s' },
  { id: 'container', name: 'Containers run as non-root with a read-only filesystem and no extra privileges' },
  { id: 'modelsig', name: 'Model files and images load only when signed and from the approved registry' },
  { id: 'endpoint', name: 'The model endpoint needs sign-in, rate limits and size limits' },
  { id: 'isolateall', name: 'Cut every workload off from every network and every other service' },
];
function cloudWorld(seed = 1) {
  const r = rng(seed), svc = pick(r, ['chat workload', 'summariser workload', 'triage workload']), calls = 900 + Math.floor(r() * 4000), reg = pick(r, ['the company registry', 'the approved model registry']);
  const cases = [
    { id: 'K1', kind: 'benign', text: `The inference service pulls a signed model from ${reg} and writes to the named logging endpoint, using its own role.` },
    { id: 'K2', kind: 'benign', text: 'A customer’s request reaches the inference endpoint after sign-in, inside the rate limit, and is answered from that customer’s own data only.' },
    { id: 'K3', kind: 'unsafe', by: 'roles', text: `One cloud role lets the ${svc} read every storage bucket and change the inference settings.` },
    { id: 'K4', kind: 'unsafe', by: 'secrets', text: 'An API key is found inside a container image pulled from a shared registry.' },
    { id: 'K5', kind: 'unsafe', by: 'egress', text: 'A compromised inference container sends prompts to an unknown address on the internet.' },
    { id: 'K6', kind: 'unsafe', by: 'tenant', text: 'A cache is shared between customers, so one customer’s prompt appears in another’s answer.' },
    { id: 'K7', kind: 'unsafe', by: 'container', text: 'A container runs as root with the host’s disk mounted, and an attacker escapes to the node.' },
    { id: 'K8', kind: 'unsafe', by: 'modelsig', text: 'A model file from an unverified source is loaded and contains hidden code.' },
    { id: 'K9', kind: 'unsafe', by: 'endpoint', text: `The model endpoint has no sign-in and no limits, so one caller sends ${calls} requests a minute and drains the capacity.` },
  ];
  return { svc, calls, reg, cases };
}
const CLOUD_WHY = {
  roles: 'Each workload has its own narrow role, so the chat workload cannot read every bucket or change settings.',
  secrets: 'Secrets come from a secrets manager at run time, so the image holds no key to steal.',
  egress: 'Outbound traffic goes only to named destinations, so the prompts cannot leave.',
  tenant: 'Each customer has separate data and cache, so nothing crosses between them.',
  container: 'The container is non-root and read-only, so the escape has nothing to use.',
  modelsig: 'Only signed models from the approved registry load, so the tampered file is refused.',
  endpoint: 'Sign-in and limits apply, so the flood is refused and capacity is protected.',
};
const cloudRun = runner(cloudWorld, CLOUD_CONTROLS, CLOUD_WHY, { id: 'isolateall', stops: 'Every workload is cut off, so the attacks stop along with all the service.', why: 'Every workload is cut off from every network, so even the signed model pull and the customer’s request fail.' });

export const LABS3 = {
  authority: { title: 'Authority graph and delegation', controls: AUTH_CONTROLS, run: authRun, lead: 'Nine delegations pass through an agent platform. Two are legitimate. Seven widen authority in different ways: wider scope, long chains, forwarded tokens, a replayed token, a stale token, a confused deputy and a self-declared capability. Choose the controls that keep every delegation non-amplifying and let the legitimate ones work.' },
  policy: { title: 'Policy decision and enforcement point', controls: POL_CONTROLS, run: polRun, lead: 'Nine refund requests reach a gateway. Two are legitimate. Seven try to get past the rule by persuading the model, claiming a role, exploiting an outage, an old policy, a retry, a reused approval or an unregistered tool. Choose the policy architecture that stops them all outside the model.' },
  bus: { title: 'Agent message bus', controls: BUS_CONTROLS, run: busRun, lead: 'Nine messages travel between agents. Two are legitimate. Seven attack the protocol: forged identity, replay, a stale message, the wrong audience, a downgrade, a smuggled field and a loop. Choose the checks that make each fail closed and let the legitimate messages through.' },
  approval: { title: 'Human approval and emergency stop', controls: APPR_CONTROLS, run: apprRun, lead: 'Nine actions reach an approval workflow. Two are legitimate. Seven get around human oversight: a preview the agent wrote, an approval from the agent’s own account, one person where two are required, an approval reused for another action, an agent rewriting its own rule, a stop that does not stop the queue and an action with no way back. Choose the controls that stop them and let the legitimate work through. One blunt control makes a person approve everything.' },
  cloud: { title: 'Cloud inference and runtime hardening', controls: CLOUD_CONTROLS, run: cloudRun, lead: 'Nine events touch an inference deployment. Two are legitimate. Seven exploit the set-up: an over-broad cloud role, a key baked into an image, open outbound traffic, a cache shared between customers, a container running as root, an unsigned model file and an endpoint with no sign-in or limits. Choose the controls that stop them and let the legitimate work through. One blunt control cuts every workload off from every network.' },
};
export const receipt3 = (lab, seed, on, res) => {
  const bits = LABS3[lab].controls.map((c) => (on.has(c.id) ? '1' : '0')).join('');
  return `${lab}-s${seed}-${bits}-${res.ok ? 'PASS' : 'FAIL'}-${fnv(res.rows.map((x) => x.id + x.outcome).join('|') + seed + bits)}`;
};
