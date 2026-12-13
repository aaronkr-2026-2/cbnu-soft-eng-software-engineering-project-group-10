# AI_LOG.md

## October 20 signup transaction checks — prepared on 2026-10-19

**Tool(s) used:** Codex, Node.js test runner, local PostgreSQL.
**What I asked for:** Implement the October 20 backend task and leave committing and pushing to me.
**What I kept as-is:** Signup service, database schema, and frontend.
**What I changed or rejected, and why:** Added two concurrent-signup integration cases for duplicate normalized email and duplicate student number. Each checks one 201 and one 409, exactly one linked user/student pair, and a successful retry after correcting the conflicting value. Updated API.md. Existing transaction handling passed, so no service changes were needed.
**Validation:** Build, seven integration tests against the dedicated test database, and lint passed.
**Something the AI got wrong that I had to catch:** Earlier explanations confused already committed October 19 tests with new work. This entry describes the newly added October 20 test coverage, implemented on October 19 at my request.

## Signup required-field tests — 2026-10-19

**Tool(s) used:** Codex, Node.js test runner, local PostgreSQL.
**What I asked for:** Add small integration tests for missing signup fields and leave committing and pushing to me.
**What I kept as-is:** Existing API validation, database schema, and authentication behavior.
**What I changed or rejected, and why:** Added four named cases omitting email, password, full_name, or student_number. Each checks HTTP 400 and unchanged users/students row counts in the dedicated test database. No new features or migrations were needed.
**Something the AI got wrong that I had to catch:** No user correction recorded for this increment.

## Small backend increment: login rate limit — 2026-10-17

**Tool(s) used:** Codex, NestJS guard documentation, local test tools.
**What I asked for:** Add a small useful backend mechanism for the next contribution.
**What I kept as-is:** Existing authentication and database schema.
**What I changed or rejected, and why:** Added only a per-IP login request limit with 429/Retry-After, unit and integration checks, and API documentation. No new business features or database migration.
**Something the AI got wrong that I had to catch:** No user correction recorded for this increment. The implementation explicitly documents single-process and shared-IP limitations.

## Scope correction: start with accounts only — 2026-10-13

**Tool(s) used:** Codex and local PostgreSQL.
**What I asked for:** Undo the oversized implementation and start with database connection, users/students, signup, login and logout.
**What I kept as-is:** PostgreSQL connection and secure password/session handling.
**What I changed or rejected, and why:** Removed report/chat code, their active migrations, benchmark plan and unused setup/testing dependencies. Created a fresh small database; preserved the old database and a dump under ignored .local/previous-scope. Earlier entries below describe work now superseded by this smaller scope.
**Something the AI got wrong that I had to catch:** The assistant implemented too many features at once for a project with two months remaining. I asked for smaller, understandable increments.

## Local PostgreSQL and REST API implementation — 2026-10-13

**Tool(s) used:** Codex, official PostgreSQL/EDB and NestJS documentation, Node.js, local PostgreSQL 17.11.
**What I asked for:** Prepare local PostgreSQL, apply migrations and build APIs on the agreed schema.
**What I kept as-is:** NestJS and PostgreSQL; existing frontend left for subsequent integration.
**What I changed or rejected, and why:** Added portable PostgreSQL, private generated credentials, a separate test database, persistent auth sessions, report APIs and chat storage APIs. Disabled placeholder Observe instrumentation. Added real PostgreSQL HTTP integration tests rather than relying only on embedded schema checks.
**Something the AI got wrong that I had to catch:** During implementation, a test connection URL was initially generated with a broad string replacement that also changed the username. Codex corrected it with URL pathname parsing before rerunning the passing integration test; no user intervention was claimed.

## Local PostgreSQL schema and benchmark preparation — 2026-10-13

**Tool(s) used:** Codex, terminal, official PostgreSQL and PGlite documentation.
**What I asked for:** Connect PostgreSQL, define tables including chat, and prioritize a working backend with measured performance before large-scale claims.
**What I kept as-is:** NestJS, relational business data, and existing demo endpoints.
**What I changed or rejected, and why:** Replaced the unapplied Supabase-specific schema with local PostgreSQL migrations; added chat membership/retry constraints, setup documentation and a benchmark plan. No million-RPS claim is made.
**Something the AI got wrong that I had to catch:** The initial local-versus-cloud recommendation was too quick; further discussion separated database size, concurrency and request throughput. Live database setup still depends on an available PostgreSQL server.

Every time you update your project, please make a note of what you did in the `AI_LOG.md` file, according to the following template.

---

## Product pitch, MVP and first homepage — original date unrecorded
**Tool(s) used:**
**What I asked for:**
**What I kept as-is:**
**What I changed or rejected, and why:**
**Something the AI got wrong that I had to catch:**

---
Tool(s) used:
ChatGPT, VS Code, Next.js + Tailwind CSS for FE and Nest.js for BE; both tools used TypeScript.

What I asked for:
I used ChatGPT to help organize my CampusFind project idea, define the MVP, choose the tech stack, and create a simple development plan. I also asked it to help me create a first demo homepage UI, which I may change the homepage to be more suitable and more optimal.

What I kept as-is:
I kept the main idea of a campus lost-and-found platform and the core features such as login, lost/found posts, search, filters, item details, and recovered status. I also kept the suggested homepage sections and used mock data first to build the UI.

What I changed or rejected, and why:
I kept the item-matching feature as optional because it may take too much time for a 2–3 week solo project. I also decided not to add unnecessary libraries or complicated state management at the beginning.

Something the AI got wrong that I had to catch:
The AI used the term "Nest.js API Routes" for the backend. I noticed that this was inaccurate because Next.js has API Routes, while NestJS should be used as a separate backend API framework. I corrected the stack to Next.js for the frontend and NestJS for the backend.

---

## Sprint 01 planning and repository diagnosis — 2026-10-07

**Tool(s) used:** Codex, VS Code, Git and GitHub.

**What I asked for:** Review the current CampusFind code and help prepare a one-week sprint plan, including GitHub Issues, priorities, acceptance checks, task estimates and a Definition of Done.

**My contribution:** I provided the assignment requirements and the existing project as the basis for planning, reviewed the explanation of each homework requirement, and requested revisions to the documentation. I remain responsible for implementing the selected tasks and checking their results.

**AI support:** Codex inspected the repository, proposed backlog priorities and estimates, drafted the sprint document, and created the labeled GitHub Issues.

**What I kept as-is:** The CampusFind product vision, solo-project scope, Next.js frontend and separate NestJS backend.

**What I changed or rejected, and why:** The sprint scope was narrowed to API-backed browsing and the report detail/navigation flow to fit one week. Persistent posting, production authentication, image uploads and deployment were deferred. Detailed checks and estimates are recorded in `SPRINT_01.md`.

**Something the AI got wrong that I had to catch:** The initial AI log included unnecessary review reminders and process commentary. I asked for a shorter entry focused on the required fields.

## English documentation correction — 2026-10-17

**Tool(s) used:** Codex.
**What I asked for:** Keep project content in English and leave commits and pushes to me.
**What I kept as-is:** API behavior, schema and application logic.
**What I changed or rejected, and why:** Translated backend API/setup documentation and the remaining Vietnamese frontend comments. Unstaged the previously prepared full-project addition; no commit or push was performed in this correction.
**Something the AI got wrong that I had to catch:** The assistant had written project documentation in Vietnamese. I clarified that project content must be in English and that I will handle future pushes myself.

## Backend plan October 21–28 — implemented on 2026-10-28

**Tool(s) used:** Codex, Node.js test runner, Vitest, local PostgreSQL.
**What I asked for:** Complete the remaining backend plan through October 28 after a break, without editing frontend or pushing commits.
**What I kept as-is:** Existing signup/login/session logic, applied migrations and frontend files.
**What I changed or rejected, and why:** Added validated PORT/CORS_ORIGINS configuration and startup URL reporting; covered missing/malformed/unknown tokens, wrong credentials, independent sessions, repeated logout, CORS and safe database-error responses. Documented session lifetime, in-memory client token policy, error handling and local setup. Proposed reports/categories/locations in REPORTS_SCHEMA.md without implementing later migrations or chat.
**Validation:** Build, 12 integration tests and 18 unit tests passed against the dedicated test environment. Lint was rerun after correcting an unbound-method warning in the test stub.
**Something the AI got wrong that I had to catch:** No user correction recorded in this increment. All work was performed on October 28; the plan dates are scope labels, not claimed implementation dates.

## Backend plans October 29–30 — implemented on 2026-10-29

**Tool(s) used:** Codex, TypeScript, Vitest, Node.js test runner, local PostgreSQL.
**What I asked for:** Prepare backend work for the October 29 and 30 plan on Tung, leaving commit and push to me.
**What I kept as-is:** Frontend, account logic, applied migrations and live API routes.
**What I changed or rejected, and why:** Added reports list/detail TypeScript contracts and fictional fixtures, documented response fields, public-data exclusions, errors and cursor semantics. Added a week-two review with lessons and remaining work. No reports endpoint or migration was introduced ahead of the planned step. Team agreement on the contract remains pending frontend review.
**Something the AI got wrong that I had to catch:** No user correction recorded for this increment. The October 30 review was prepared on October 29, not backdated or represented as work performed on October 30.

**Validation for the October 29–30 increment:** Build, 12 integration tests,
18 unit tests, one e2e smoke test and lint passed on October 29.

## Frontend account integration through October 28 — 2026-10-28

**Tool(s) used:** Codex, Next.js local documentation, ESLint, Next.js build, Playwright with Microsoft Edge.
**What I asked for:** Implement the frontend plan through October 28 on Thanh; leave commit and push to me.
**What I kept as-is:** Backend code and database, existing listing fixtures and visual layout.
**What I changed or rejected, and why:** Connected registration/login/me/logout to the shared API service; added pending/error handling and duplicate-submit guards. Replaced localStorage demo authentication with an in-memory token and server account data, expiry/focus checks and retryable logout. Made profile read-only because the backend has no profile-update endpoint. Added public environment example, setup/session documentation and a card/detail design proposal. Listing persistence remains a local demo.
**Validation:** ESLint and production build passed. Edge browser checks with mocked API responses passed for required signup fields, 409, pending state, registration success, wrong/correct login, profile, failed/successful logout, reload sign-out and 401 expiry; no browser exceptions or mobile horizontal overflow. This does not claim end-to-end PostgreSQL verification.
**Something the AI got wrong that I had to catch:** No user correction recorded for this increment. The initial workspace pointed at Tung; the matching frontend checkout on Thanh was identified before editing.


## Merge Tung and Thanh into main — 2026-10-29

**Tool(s) used:** Codex, Git, backend test runners, ESLint and Next.js build.
**What I asked for:** Merge both contributors' branches into main and push the merged result.
**What I kept as-is:** Backend and frontend contributions, original commit authors, and both branches' AI log entries.
**What I changed or rejected, and why:** Resolved the AI_LOG.md append conflict by preserving both histories. Added backend/.gitattributes to keep SQL migration files in LF format: Windows CRLF conversion caused the unchanged migration to fail the stored checksum check. No SQL or stored migration checksums were changed.
**Something the AI got wrong that I had to catch:** No user correction recorded during this merge.

**Validation:** Frontend lint/production build and backend build/lint, 18 unit tests,
one e2e smoke test and 12 PostgreSQL integration tests passed before pushing main.

## Remaining backend implementation — October 30–31, 2026

**Tool(s) used:** Codex, NestJS, PostgreSQL, Vitest and Node.js test runner.
**What I asked for:** Implement the remaining backend plan through December and
prepare deployment with a zero-budget option, leaving Git push to me.
**What changed:** Added report/catalog migrations and APIs, ownership checks,
search and cursor pagination, validated image storage, private conversations,
idempotent messages and authenticated SSE refresh events. Added health checks,
runtime configuration, Docker packaging, Render/Neon deployment instructions
and bounded local benchmark tools.
**What stayed unchanged:** Frontend files and the original auth migration.
**Validation:** Initial local checks passed: 28 unit tests, one e2e test,
21 integration tests, build and lint. BENCHMARK_RESULTS.md records short local
measurements and their limitations. Deployment and Docker execution have not
been verified on a cloud host. No commit or push was performed.
**Limitations:** This is a single-instance demo baseline. Email verification,
password recovery, moderation and distributed rate limiting remain outside this
implementation. User review and frontend integration are still required.

## Frontend MVP completion for deployment testing — 2026-10-31

**Tool(s) used:** Codex, installed Next.js documentation, ESLint, TypeScript,
Playwright with Microsoft Edge, and the existing backend against a dedicated
local PostgreSQL test database.

**What I asked for:** Implement the remaining frontend plan through December on
Thanh under the existing TanThanh1603 Git identity, leaving commit and push to me.

**What I kept as-is:** Backend source code, database migrations and Git identity.
No cloud resource was created, and the local daily plan remains ignored.

**What changed and why:** Replaced local report fixtures with real catalogs,
search/filter/cursor APIs, direct detail pages, owner actions and image upload.
Added private inbox/history/send/retry and authenticated SSE with reconnect
recovery across missed pages. Kept tokens in memory, added responsive/error states
and deployment documentation. Updated Next.js to 16.4.3 and compatible dependency
patches after audit findings.

**Validation:** See frontend/VALIDATION.md for final checks and remaining deployment
limitations. Browser tests include mocked failures and two real test accounts;
they do not certify cloud performance or production capacity.

**Corrections during implementation:** Browser tests caught a search debounce
navigation race, which was fixed using URL-only filter updates and pending-search
feedback. Initial test locators also needed correction to distinguish application
alerts from Next.js route announcements. No user acceptance or deployment is
claimed by these automated checks.

## Deployment diagnostics and frontend error feedback — 2026-11-16

**Request:** Review and improve both frontend and backend after the deployment
issues, leaving GitHub pushes to the user.

**Changes:** Readiness checks now require all ten application tables, preventing
a database connection alone from reporting a healthy application before migration.
Unexpected backend errors receive a generated reference ID and a fixed diagnostic
category without logging raw SQL, credentials or request data. Frontend error
messages distinguish timeouts from connection failures and display validated
reference IDs for support. Writes are not automatically retried.

**Validation:** Backend build, lint and 34 unit tests passed. Frontend lint,
production build and six targeted Playwright checks passed across desktop and
mobile. Restored missing backend dependencies using the existing lockfile.
Readiness tests mock database results; no cloud deployment or production account
creation was performed. The table check does not validate columns or indexes.
LOCAL_DAILY_PLAN.md remains ignored. No commit or push was performed.

## Occurrence-date search filters — 2026-11-18

**Request:** Continue adding useful functionality to the MVP.

**Changes:** Added inclusive occurred_from/occurred_to query parameters to public
and account-scoped report lists. The API validates calendar dates, future dates,
repeated parameters and reversed ranges. Browse items now offers two date inputs,
persists filters in the URL, resets pagination on changes and supports clearing
the range. Existing keyword/type/status/category/location filters still compose
with the dates. No schema migration is required. Deploy the backend before the
frontend because older API versions reject the new query parameters.

**Security maintenance:** The build and npm audit reported GHSA-mfr8-8qww-v76h
for Next.js 16.4.3. Updated Next.js and eslint-config-next to the compatible
16.4.6 patch; dependency verification is recorded below.

**Backend validation:** Build, lint and 34 unit tests passed. The feature
integration suite passed all 10 tests against a dedicated local PostgreSQL test
database, including exact-day boundaries, open-ended ranges, cursor pagination,
account scoping and invalid dates. Fixtures were cleaned by the suite and the
temporary PostgreSQL process was stopped. No production data was changed.

**Frontend validation:** Lint and production build passed on Next.js 16.4.6.
Playwright: 20 passed across desktop/mobile, with two opt-in live-backend tests
skipped. The new date-filter scenario verifies URL restoration, clearing,
pagination reset and blocking reversed ranges. Runtime npm audit reports zero
vulnerabilities; npm install still reports seven moderate findings in development
dependencies. No commit, push or deployment was performed.

## Personal filters and possible matches — retrospective, 2026-12-13

**Tool and request:** Codex helped compare lost-and-found workflows and extend report discovery. The implementation reused authenticated personal filters and public queries for opposite-type reports. It kept the campus-wide fallback and left ownership verification to users.

**Correction:** The initial browser test timed out locating the status field. Selecting the combobox by accessible role and name fixed the test. Mocked results exercise the query rules, not the accuracy of real-world matches.

## Final submission milestones — 2026-12-13

**Tool and request:** Codex compared the course PDF against main at 2dc3472. The entries below describe this repository pass. Earlier entries document the original work where available.

| Milestone | Kept, corrected or deferred |
| --- | --- |
| Weeks 2–5, product and process | Preserved the original sprint and personas, linked the issue board and added acceptance checks. Corrected the solo description in the current overview using the final presentation and commit history. |
| Weeks 6–8, architecture and deployment | Traced browser, API and database boundaries. Documented the Docker startup fix after a quoted command failed with exit 127. Checked the public homepage and readiness endpoint. |
| Weeks 9–10, security and style | Inspected session handling, origin checks and request limits. Kept the existing ESLint and Oxlint configurations. Recorded remaining risks separately from implemented controls. |
| Week 11, tests and review | Added calendar and cursor regression tests. Checked the feedback PR and recorded the missing peer review. Local inspection cannot supply a teammate's approval. |
| Week 12, handoff and CI | Replaced stale mock-only setup instructions, linked API references, recorded two decisions and added CI and a PR template. The hosted workflow still needs a run on main. |
| Week 13, licensing | Preserved the existing restrictive position pending a team decision on granting reuse rights. |

**Verification:** Both builds and linters passed locally. Backend checks passed (34 unit, 1 HTTP and 22 integration checks using temporary PostgreSQL). All 3 root tests and 26 frontend checks passed. The browser run used mocked APIs and parser tests. No live account was created.
