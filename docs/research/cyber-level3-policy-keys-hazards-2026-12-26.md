# Cyber research note: Level 3 policy, keys and hazards (2026-12-26)

Sources, with how each was used.
- IETF Internet-Draft draft-ietf-wimse-aims-00, AI Identity Management System, 2026-09-15, WIMSE working group, Informational, expires 2027-03-19. **Read** 2026-12-17. A draft, not a standard. Used for: one identifier per agent, no static API keys, runtime short-lived credentials, model never holds credentials, token exchange and chaining, CIBA, shared signals, tamper-evident logs. Policy and compliance are out of its scope.
- IETF Internet-Draft draft-klrc-aiagent-auth-03, 2026-07-06. **Read**; replaced by the draft above.
- AWS Security Blog, Cedar for multi-agent chains, 2026-07-06. **Read** (stored copy). Vendor post. Used for: policy evaluator outside the reasoning loop, three layers, first deny halts, attributes must come from an authoritative source.
- STPA Handbook (Leveson and Thomas, 2018); STPA-Sec (Young and Leveson, 2014); NIST SP 800-162; NIST SP 800-57; RFC 8693; Saltzer and Schroeder 1975; SPIFFE. **Known, not re-read.**
- arXiv 2506.01782, STPA for frontier AI. **Title only.**
Gaps found in the course before this change: no hazard analysis, no policy architecture lesson, no key management or federation. All three added.
