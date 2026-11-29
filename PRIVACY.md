# Privacy and prototype limitations

This is a browser demonstration, not a deployed mobile protection service. Use fictional information only. This notice is a factual data map, not a declaration of compliance with any law.

| Data | Prototype behaviour | Retention / recipient |
|---|---|---|
| Language, text size, consent switches | Saved in browser localStorage | Until reset/delete; available to scripts on the same origin |
| Trusted person's name/number | Demo form data saved locally | Until reset/delete; no SMS is actually sent |
| Code word | Salted digest stored locally; FNV fallback exists if WebCrypto fails | Prototype-only protection, unsuitable for production authentication |
| Demo pause outcomes | Stored as weekly event records | Pruned when a new completed event is stored; otherwise until deletion |
| Export | JSON/CSV weekly counts and taxonomy on explicit action | Local downloaded file; app deletion does not erase downloaded files |
| Calls, bank events, SMS, AI output | Preset simulations | No real device access, message reading or model inference |

The static prototype contains a restrictive Content-Security-Policy and no external assets. Opening a hosted copy still makes an initial request to that host, which may log IP address and time. Other pages on a shared origin can access localStorage. Browser extensions, backups and device access are outside this demo's protection.

The simulated status URL is not a separate deployed service. In a future service, URL fragments are generally not part of the HTTP request target, but page scripts and anyone receiving the link can read them. Fragments do not provide authentication, confidentiality or protection against forwarded links. SMS also exposes data to the recipient and mobile providers. There is no real STOP handler here.

Weekly aggregation removes direct identifiers from the demo export schema; small groups can still reveal sensitive behaviour. No public data pooling or small-count suppression service has been implemented. Do not publish real personal-use exports without a separate risk review and effective disclosure controls.

**Delete all my data** removes the app's current local settings/events, clears active/pending demo timers and returns to onboarding. It does not erase browser backups, downloaded exports, screenshots or records held by another person.

A native application would need a new data map, permission review, validated retention and deletion, trusted-contact consent/opt-out, abuse controls and review of applicable privacy obligations before use. No legal review has been supplied.

Maintainer identity and a monitored privacy/security contact must be confirmed in GOVERNANCE.md before collecting real information.
