# Training home, hero and payment research (arch, 2026-12-26)
Evidence labels: read (page fetched and read today), abstract, title, known, opinion (practitioner claim with no data).

## Payment (answers the owner's question)
- Decision already in force: ADR-030 in CLAUDE.md section 2c: card checkout through Polar for every country, bank deposit for one-offs and prepaid terms. Card checkout is built but off until a Polar account exists. The home page says only what is on: bank deposit.
- Polar supported countries page (read): Trinidad and Tobago is listed for payouts through Stripe Connect Express; customers can buy from nearly anywhere except Cuba, Iran, North Korea, Russia and Syria; Polar is merchant of record and handles sales tax. Whether the owner's account is accepted is checked at sign-up.
- Guardian T&T article, 5 March 2026 (read): Stripe does not operate directly in T&T; PayPal and Payoneer work with conditions (PayPal 5% to receive, possible 30-day holds, withdrawal to a Visa card).
- WiPay fee page (read): T&T 3.50% plus US$0.25 on the free plan, 3.00% plus US$0.25 on paid plans, card payments only. No evidence found of a developer interface we could use; not adopted.
- Dodo Payments T&T page (read): describes accepting payments from T&T customers; says nothing about sellers based in T&T. Not adopted.

## Hero wording
- The line "Vibe coding gets you a demo. Architecture gets you a system." is an owner decision (2026-11-29) and is kept.
- Practitioner guidance on course landing pages (Unicorn Platform blog, read; opinion, no data cited): state who it is for, the outcome as something you can produce, one trust cue near the promise, a light first screen on a phone, refund terms near the action.
- SamCart landing page article (read; vendor marketing): most headline figures have no named source; the only sourced one is load time cost (attributed to Google and Akamai). No figure from it is used on the page.
- Applied: the line, a sub-line naming the audience and the result (work you can show, a certificate anyone can check), two actions, and one trust line (free previews, seven-day refund).
- Limit: no test of any wording against real visitors has been run.

## Audit result
HOME-REDESIGN-SPEC.md (cp75) found 13 problems and was never built. cp109 builds it: five sections instead of nine, four distinct academy cards, every open course in one grouped list with US$ and TT$ prices read from the catalogue, the process and research text moved to /training/how-it-works/, one certificate scope sentence, no status words. Not built: lab screenshot and founder photograph (need images and the owner's words); the price ladder (prices unchanged).
