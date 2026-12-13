# Security audit — 13 December 2026

Scope covers source inspection at 2dc3472 and read-only deployment checks. No production accounts were created.

| Risk | Evidence and control | Remaining work |
| --- | --- | --- |
| Account compromise | [Auth service](../../backend/src/auth/auth.service.ts) uses salted scrypt, hashed session tokens and a 24-hour expiry. Logout deletes the session. | Registration does not verify university affiliation. Require campus identity verification before restricting access to students. |
| Exposure of private information | [Report queries](../../backend/src/reports/reports.service.ts) select public fields. Chat reads require membership. | A user can still type a phone number into public text. Review reporting and moderation before a wider rollout. |
| Request exhaustion | [HTTP middleware](../../backend/src/main.ts) caps active requests and JSON size. | Stream connections consume capacity. Observe 503 counts and reserve headroom for sign-in. |
| Secret disclosure | Only example environment files are tracked. The frontend receives a public API origin. | Review staged files and rotate any exposed credentials. Ignore rules cannot remove committed secrets. |

Repeat the [integration checks](../guides/TESTING.md) after changes to ownership, session checks or file handling. Verify that a third participant receives 404 and that invalid uploads leave the previous photos intact.
