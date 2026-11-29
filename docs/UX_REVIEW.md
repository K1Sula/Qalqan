# UX review and design decisions

This applies the user-supplied SIS 13 theme to the prototype. It is a design review and test plan, not a completed participant study or a complete WCAG audit.

| User need / risk | Visible design choice | Evidence / remaining test |
|---|---|---|
| Panic and urgency | Calm pause screen and short suspicious-phrase checklist | src/index.html, screen 4; duration/comprehension untested |
| Privacy and autonomy | Separate unticked consents; withdrawal and local deletion | Screens 1 and 6; real-device/consent testing still needed |
| Low vision / reading comfort | A/A+/A++ plus visible focus states and reduced-motion CSS | Keyboard/zoom and assistive-technology checks still need recording |
| Language preference | kk/ru/en controls and matching translation keys | Automated parity passes; translation quality needs human review |
| Stigma from product naming | Neutral Qalqan name, adults as audience, older users among priorities | Age suffix removed from current interface |
| Trusted-contact coercion | No balance/message view; no remote-control feature | Simulation only; future abuse/forwarded-link risks in PRIVACY.md |
| False reassurance | Visible DEMO note and explicit feature limits | Phone events/SMS/AI are simulations; no prevention efficacy claim |

Suggested test: ask a consenting adult to switch language/text size, recognise a suspicious phrase, contact support, exit/reset and export/delete demo data. Record observed errors, not imagined success rates. Test with people with different reading/accessibility needs. Do not collect bank details or real scam messages.
