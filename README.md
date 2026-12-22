# Xgo Linux Package Checker — v1000.0

© 2026 Joel Garland / Xgo — All Rights Reserved.

Defensive / educational demo inspired by a Kali Linux apt terminal. Learn to read
package download logs, search a demo package catalogue, build safe-update habits,
and understand `sources.list` safety.

## Honest demo limits
- **No real downloads, no shell execution, no network calls, no system access.**
- All packages, versions and log lines are demo data, labelled as such.
- Not affiliated with Kali Linux, Debian, or any distro. Original Xgo work.

## Features
- Simulated apt download log (python3 packages, kali-rolling style, demo labelled)
  with progress bar and a guide to reading each log line
- Demo package search / category filter + package detail with safety notes
- Safe-update checklist with score
- sources.list safety explainer (official repos, signature verification, red flags)
- 5-question quiz, printable report, settings (text size, log speed)
- Dark terminal, left-hand scrolling icon rail, phone-first (375px), all buttons work

## Run
Open `index.html` in any browser. No build, no dependencies.

## Test
`node test.js` — 97 checks.

## Contributing
Ask first — see `CONTRIBUTING.md`. Pull request only, at least one approval
from Joel (@mrj101-dotcom), Joel merges. See `CODEOWNERS`.

Suggested price: US$19.
