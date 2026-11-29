# Qalqan

[![CI](https://github.com/K1Sula/Qalqan/actions/workflows/ci.yml/badge.svg)](https://github.com/K1Sula/Qalqan/actions/workflows/ci.yml)

[Repository](https://github.com/K1Sula/Qalqan) · [Workflow PRs](https://github.com/K1Sula/Qalqan/pulls?q=is%3Apr) · [MIT code license](https://github.com/K1Sula/Qalqan/blob/main/LICENSE)

An open-source, offline prototype that helps people pause during a suspicious call, recognise pressure and contact someone they trust. “Qalqan” means “shield” in Kazakh.

**Status:** team prototype aligned with DPG principles; not a DPGA-recognised DPG and not a production fraud detector. Calls, SMS, device signals, status links and the AI filter are simulated. No evidence of reduced fraud losses has been collected.

## Description and target users

For adults facing phone or message scams in Kazakhstan, especially older adults and people with limited confidence using digital services. There is no age gate. A trusted person can be a relative, friend, neighbour or support worker; using a family member is not required.

## Problem and solution

Scammers use urgency, secrecy and requests for codes or transfers. People need a calm way to interrupt that pressure without handing private messages or finances to a relative.

Qalqan demonstrates a pause, a checklist of suspicious phrases and a call-back path. The manual “I am being rushed” button is available. An optional automatic scenario illustrates a proposed rule: an unknown call together with a bank-app or SMS-code event starts a pause. The demo runs for 15 seconds; the proposed 15-minute duration remains an untested design choice. The prototype does not control a real banking app or prevent a transfer.

## SDG alignment

**Primary: SDG 10, target 10.2.** Accessible anti-scam guidance aims to support participation in digital services regardless of age or disability. Three languages (Kazakh, Russian, English), adjustable text and a trusted-person flow support this aim. This is a proposed contribution, not proof that a UN indicator has improved.

**Secondary: SDG 16, target 16.4.** Anti-scam education is conceptually related to combating organised crime. There is no measured crime reduction or institutional partnership. Target 16.a is a possible future link if institutions actually adopt the materials.

Official targets: [UN SDG 10](https://sdgs.un.org/goals/goal10), [UN SDG 16](https://sdgs.un.org/goals/goal16).

## Usage

Open [src/index.html](src/index.html) directly in a modern browser. No installation or account is needed. Use fictional data only: demo settings persist in this browser until deleted.

1. Click **Fill demo data** (demo code word: **Barsik**).
2. Run **Unknown call + banking app opens**. The pause starts in the simulation.
3. Select a suspicious phrase; try a wrong code word, then **Barsik**.
4. Open screen 5 for the simulated SMS/status view.
5. Run **Trusted contact calls + banking app** to demonstrate the known-contact case.
6. On screen 6, export demo JSON/CSV and use **Delete all my data**.

Use screen buttons **1–6**, or the corresponding number keys outside input fields. The status URL with `.example` is deliberately fictional. Open `src/index.html` locally; no account or build is needed. Actual [browser evidence](https://github.com/K1Sula/Qalqan/actions/runs/46261115063) and [screenshots](docs/screenshots/) are available. The code prototype does not require a public hosting service. All phone/SMS/AI events remain simulated.

### Development checks

```bash
npm install
npm run lint:html
python3 tools/validate.py
```

The Python validator checks dataset structure, simple identifier patterns, JSON/CSV consistency, translation-key parity and embedded data. These checks do not prove anonymity, translation quality, complete accessibility or legal compliance.

## Concept analysis

**Value proposition:** a calm, understandable pause and trusted-person contact with minimal exposure of private information. It complements bank warnings and education.

| SWOT | Assessment |
|---|---|
| Strengths | Offline demo; open source; three languages; no account; transparent trigger scenario |
| Weaknesses | No native mobile integration; no user study results; untested pause duration; weak prototype-only code-word protection |
| Opportunities | Co-design with users; NGO education; community translation; independent mobile feasibility work |
| Threats | False confidence; attacker adaptation; coercive trusted contacts; platform permission limits; difficult maintenance |

**Positioning:** bank/network tools focus on transactions or known threats; educational material teaches general awareness; family monitoring may expose private information. Qalqan explores a voluntary pause during pressure and limited trusted-person support. A sourced comparison includes Android in-call protection, Phone by Google and Kazakhstan eGov; the protective pause is not claimed as an invention. See [market analysis](docs/MARKET_ANALYSIS.md) and [concept analysis](docs/CONCEPT_ANALYSIS.md).

## DPG self-assessment

The [DPGA Standard](https://www.digitalpublicgoods.net/standard) has nine indicators, with privacy/security, content and harassment covered under indicator 9. Recognition requires DPGA review; this repository provides evidence and gaps only.

| Indicator | Evidence / remaining gap |
|---|---|
| 1. SDG relevance | Proposed connection to SDG 10.2; impact unmeasured |
| 2. Open licensing | MIT code; CC BY-SA 4.0 educational content; ODC-By 1.0 data. Check ownership and source rights before publication |
| 3. Clear ownership | Contributor copyright notice exists; five names/accounts are listed below; private reporting contacts still require confirmation |
| 4. Platform independence | HTML/CSS/JS demo works without a proprietary service. Native automation is not implemented |
| 5. Documentation | README, contribution, data, privacy, governance and security documents; repository, team and merged PR evidence linked below |
| 6. Data extraction | Local JSON/CSV demo export; no direct identifiers in export schema. Aggregation alone does not guarantee anonymity |
| 7. Privacy and applicable laws | Prototype data map documented; no legal compliance conclusion or review completed |
| 8. Standards and best practices | Automated HTML/data checks and accessibility features; full WCAG evaluation and assistive-technology testing outstanding |
| 9A–C. Do no harm | No real phone integration or public user-content service; privacy, coercion, false reassurance and reporting risks documented; safe reporting channel must be confirmed |

Details: [DPG assessment](docs/DPG_ASSESSMENT.md), [privacy](PRIVACY.md), [security](SECURITY.md).

## Documentation and structure

| Path | Purpose |
|---|---|
| `src/index.html` | Six-screen clickable prototype |
| `index.html` | Local/Pages entry point |
| `data/` | 24 illustrative scam patterns in 12 categories; JSON, CSV, data dictionary |
| `tools/` | Dataset generation and validation |
| `.github/` | CI, Dependabot version-update configuration, issue and PR templates |
| `docs/CONCEPT_ANALYSIS.md` | Problem, users, SDG, value, SWOT, positioning |
| `docs/TEAM_ROLES.md` | Verified contributions and proposed speaking order |
| `docs/AI_DISCLOSURE.md` | Confirmed current assistance and prior disclosure requiring confirmation |
| `SUBMISSION_CHECKLIST.md` | Ten requirements, evidence and remaining work |
| `docs/Qalqan_Project_Report.pdf` | 13-page report with current screenshot evidence |
| `docs/VERIFICATION.md` | Actual checks and their limits |
| `docs/screenshots/` | 17 actual captures and their source/representation notes |
| `docs/SIS_MAPPING.md` | Explicit application of SIS 1–13; no separate 14–15 per team |
| `docs/MARKET_ANALYSIS.md` | Named alternatives, documented features, SWOT and positioning |
| `docs/REQUIREMENTS.md` | Ten-point evidence map to the official assignment |
| `docs/Qalqan_Requirements_RU.pdf` | Two-page Russian checklist: status and exact evidence links |

The previous 34-page report, deck and old branded figures are retained in Git history and the original repository, not in the active tree. Current report and screenshot evidence belong in docs/. See [provenance](docs/PROVENANCE.md).

## How to contribute

Read [CONTRIBUTING](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Open an issue, create a branch or fork, make a useful change and open a pull request. Ask another member to review it. Real team members must use their own accounts; no invented authors, backdated work or empty commits.

## License explanation

| Material | License | Reason |
|---|---|---|
| Code in `src/`, `tools/`, `.github/`, root HTML and development configuration | [MIT](LICENSE) | Permissive reuse and modification |
| Educational interface text and documentation | [CC BY-SA 4.0](docs/licensing/CONTENT.md) | Attribution and sharing adaptations under the same license |
| Taxonomy in `data/` and the embedded dataset | [ODC-By 1.0](docs/licensing/DATA.md) | Open database reuse with attribution; does not override third-party rights |

Source code and embedded educational text/data have separate scopes as above. The project is not affiliated with a bank, government body, university lab or NGO unless an actual agreement is documented.

## Team roles and AI disclosure

The five members and their repository-visible contributions are listed below. Commit/PR evidence establishes these file contributions; it does not establish exclusive authorship of every research or design idea.

| Member | GitHub | Verified repository contribution | Evidence |
|---|---|---|---|
| Kadyr Sultan | [K1Sula](https://github.com/K1Sula) | UI figures, diagrams and their integration | [PR #4](https://github.com/bissembayevd/Qalqan-60plus/pull/4) |
| Bissembayev Dostyk | [bissembayevd](https://github.com/bissembayevd) | Initial prototype, dataset, scripts and repository integration | [Initial commit](https://github.com/K1Sula/Qalqan/commit/88688ebb8df6cf9621419377ca33c6c9b7e3b6d7) |
| Bekkaliev Zharas Olshasovich | [yozhorachill](https://github.com/yozhorachill) | README, initial report, pitch files and submission documents | [PR #1](https://github.com/bissembayevd/Qalqan-60plus/pull/1), [PR #2](https://github.com/bissembayevd/Qalqan-60plus/pull/2) |
| Aizhan Tuleyeva | [tuleeva](https://github.com/tuleeva) | Licenses, governance, contribution guide, Code of Conduct and templates | [PR #5](https://github.com/bissembayevd/Qalqan-60plus/pull/5) |
| Kadyrova Nazerke | [dnbinaz](https://github.com/dnbinaz) | Privacy and security documents | [PR #3](https://github.com/bissembayevd/Qalqan-60plus/pull/3) |

Presentation responsibilities are suggested in [TEAM_ROLES](docs/TEAM_ROLES.md). Original commits from all five members were imported without author/date rewriting. The linked PR records remain in the previous repository; they are not new PRs here. [Migration details](docs/PROVENANCE.md) explain the distinction.

**AI disclosure:** the pre-existing repository states Claude assisted with drafting, prototype code/debugging, diagrams and slides. In this revision, OpenAI Codex assisted with the repository audit, neutral branding, documentation, prototype reset cleanup, CI/Dependabot repair and report/checklist preparation. The team should confirm the prior tool-use description. No research responses, test participants or GitHub collaboration history were fabricated. See [AI_DISCLOSURE](docs/AI_DISCLOSURE.md).

## Applying prior learning

The full assignment requires explicit use of SIS 1–15. [SIS_MAPPING](docs/SIS_MAPPING.md) links the supplied SIS 1–13 themes to project evidence. The team confirms no separate SIS 14–15; the discrepancy with the PDF wording is noted, without invented topics or findings.

## Verified delivery evidence

Migration PR #1 is merged. Main CI passes and Dependabot has produced real updates. The Chromium evidence run passed 18 interface assertions and captured 17 images; API response images are labelled accurately. The final report is 13 pages including screenshots. Every team member still reviews and uploads their own final submission.
