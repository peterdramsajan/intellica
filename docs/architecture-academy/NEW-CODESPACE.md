---
name: new-codespace
description: The short, tested steps to set up a new Codespace or move the repo to a new GitHub account, from a downloaded zip, with the course key and tokens (read when the owner says Codespaces is full or the repo is moving)
---
# New Codespace or new repo: the short way (arch lane, cp109, 2026-12-26)

Written after the December 2026 move cost the owner a day. Rule for every chat: give these steps and nothing else. Do not discuss billing theory or ask which kind of account it is unless a step fails. Work from zips; no chat scans or pushes to the repo.

1. **Code.** On GitHub, old repo, Code, Download ZIP. (If the old Codespace opens, zip it instead, leaving out `node_modules` and `.git`, so `.course-key` and `.pay.json` come with it.)
2. **New repo.** New repository, name `intellica`, Private, tick Add a README.
3. **Codespace.** Code, Codespaces, Create. If it refuses, the account or organisation has no Codespaces allowance: set a spending limit in Settings, Billing.
4. **Unpack.** Drag the zip into the file panel, then run:
   `cd /workspaces/intellica && rm -f README.md && unzip -q -o *.zip -d /tmp/repo-in && cp -a /tmp/repo-in/*/. . && rm -rf /tmp/repo-in *.zip && npm install`
5. **Course key.** New File named `.course-key`, paste the key from the owner's notes as one line. Skip `.pay.json`: the deploy makes a new one and prints the owner key and ntfy topic; the owner saves both.
6. **Tokens.** Repo Settings, Secrets and variables, Codespaces: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Then Ctrl+Shift+P, Codespaces: Rebuild Container.
7. **Push.** `git add -A && git commit -m "Move repo" && git push origin main`. GitHub push protection may block an encrypted course file that looks like a key (a false positive: open the link it prints, choose false positive, allow, push again).
8. **Deploy.** `npm run training && node tools/check-arch-academy.mjs && node tools/check-docs.mjs && npm run deploy -- home`. It must end with `VERIFIED`.

If a step fails, ask for the last 15 lines and give one fix.
