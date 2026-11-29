# Verification on 29 November 2026

## Source and history
Migration PR #1 is merged: https://github.com/K1Sula/Qalqan/pull/1
Original author/date history for all five human members is preserved. A bot is not counted as a human. Original PR records stay in the previous repository; provenance links explain this.

## Checks
- HTML, data and translation CI passes on main (example run: https://github.com/K1Sula/Qalqan/actions/runs/46260529387). Node 24 is selected. Dependabot updated the current validator to html-validate 11.22.1.
- Data validation covers 24 patterns, 12 categories and 187 interface keys in each of three languages, including JSON/CSV/embedded consistency and a simple identifier-pattern scan.
- 24 earlier jsdom interaction checks passed for the same current application code.
- Actual Chromium 151.0.7922.34 verification passed 18 interaction assertions and captured 17 screenshots: https://github.com/K1Sula/Qalqan/actions/runs/46261115063
- Browser evidence tested commit e49b9b05602e26398e9bcc406321884ddc6fa3dd. Its app source matches the migrated application; subsequent report/evidence edits do not add native features.
- No prototype JavaScript page errors were observed. JSON and CSV downloads and reset/local deletion were verified.
- Dependabot has generated real update PRs in this repository; several were merged.
- Root MIT is recognised by GitHub; content/data terms are separately explained.

## Screenshot/source limits
The prototype ran on a temporary loopback HTTP server in CI, not on the user's machine or as a public deployment. GitHub's commits HTML was rate-limited; those screenshots use authentic official REST API responses and are labelled accordingly. Exact capture metadata and the warning are in evidence/browser-results.json. Full captures are in screenshots/.

These checks do not prove fraud-prevention efficacy, participant-research results, native phone/SMS integration, model inference, full WCAG conformance or legal compliance. Those are not claimed.

## Final artifacts
Qalqan_Project_Report.pdf: 13 pages including screenshot evidence. Qalqan_Requirements_RU.pdf: two-page requirement/evidence map. Every student must review and upload the actual final submission personally.
