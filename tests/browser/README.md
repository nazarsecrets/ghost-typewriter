# P1 browser checks

These use disposable browser contexts and text. Clipboard writes and Ghost
responses are mocked; no manuscript is sent to an AI provider or publisher.
Generated downloads and screenshots live in ignored `output/playwright/`.

Start Vite with `GHOST_LOCAL=1 npm run dev -- --host 127.0.0.1 --port 5173`.
Using the Playwright CLI skill wrapper, open session `p1publish` at that URL,
then run in order:

```sh
~/.codex/skills/playwright/scripts/playwright_cli.sh -s=p1publish open http://127.0.0.1:5173 --headed
~/.codex/skills/playwright/scripts/playwright_cli.sh -s=p1publish run-code --filename tests/browser/p1-publishing.js
~/.codex/skills/playwright/scripts/playwright_cli.sh -s=p1publish run-code --filename tests/browser/p1-recovery.js
```

The first check produces `/tmp/typewriter-p1-backup.json`, consumed by the
second. It verifies all publishing actions, private note exclusion, counts on
successful events only, no-AI reading, preserved focus, legacy view recovery,
backup metadata, later-session writing, overflow copy and 320px layout.
These targeted checks supplement the unit checks run in Pages. The broader
P2 editor smoke suite remains separate work.

Remaining P1 controls (disposable profile, mocked local speech, no provider call):
`playwright_cli.sh -s=p1remaining run-code --filename tests/browser/p1-remaining.js`
with the local app at port 5173. Covers empty departure, publication confirmation
and reload, local speech/highlight/Space/cleanup, remote-only hiding, kept Query
provenance with untouched prose, and 320px overflow. Mocked speech establishes
control behavior, not audible OS voice quality.
