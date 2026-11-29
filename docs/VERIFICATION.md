# Verification on 29 November 2026

## Passed locally
- Both HTML files pass html-validate 11.21.1. Node 24 is used locally and selected in CI; it satisfies the validator engine requirement.
- Python validation: 24 illustrative patterns, 12 categories, 187 interface keys in each of three languages; JSON/CSV/embedded consistency and simple identifier-pattern scan pass.
- 24 DOM interaction checks pass with Node.js 24 / jsdom 26.1.0, including absence of age/discipline labels, autocomplete semantics, consent, language/text sizing, demo scenarios, code-word exit, exports and deletion. This is not a browser visual or mobile test. Code-word testing uses the fallback digest path.
- Original transient code-input residue after reset was reproduced; the revised version clears it. Existing navigation already cancelled pending callbacks; no original pending-timer bug is claimed.

## Remote evidence verified
- Public repository: https://github.com/bissembayevd/Qalqan-60plus
- Five human contributors: bissembayevd, yozhorachill, K1Sula, dnbinaz, tuleeva.
- Merged human PRs #1–5. PR #6 is a Dependabot update, not a human contribution.
- No formal submitted reviews were returned for PRs #1–5; do not describe merge history as evidence of specific review comments.
- Main run 45232966645 failed: html-validate 11.21.1 was run on Node 20 and called unavailable fs.globSync. Also, lint targeted a missing root index.html. The repair selects Node 24 and adds that file. Three autocomplete findings from the newer validator were fixed.
- Dependabot configuration was deleted in main commit 05c6ad71. This branch restores npm and GitHub Actions weekly version-update configuration. Verify service operation after merging. Version-update configuration is separate from vulnerability-alert settings.
- Main LICENSE contains MIT terms plus extra scope prose and GitHub reports Other. This branch leaves the standard MIT text in LICENSE and explains code/content/data scopes in README. Recheck GitHub identification after merge.
- GitHub Pages is not configured; a hosted prototype is optional for the supplied requirements.
- The existing long DOCX was rendered: exactly 34 pages. It exceeds the supplied 3–20-page limit. Use the compact neutral PDF base in docs/ and add current screenshots before submission.

## Limits
No browser visual, real SMS/call, model inference, native permission, full WCAG, legal-compliance or measured impact audit is claimed. Browser launch/local-file navigation were unavailable in this environment. No survey/interview results were fabricated. The current PR Checks and resulting main run remain the authoritative remote CI evidence.

## Repair PR result

PR #7: https://github.com/bissembayevd/Qalqan-60plus/pull/7
The HTML/data/translation job passed on code commit 22d77d3 in run 46256345384 (15 seconds). Subsequent documentation-only updates can trigger a fresh run; verify the latest PR Checks. The main branch remains unchanged until a team member merges the PR.

GitHub still returned Other/NOASSERTION when the cleaned branch LICENSE was queried. MIT terms are visible in LICENSE; additional content/data licenses remain separate. The GitHub repository label is not the authoritative text or a guarantee of detection. Official guidance notes that multiple licenses can complicate automatic identification: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository
