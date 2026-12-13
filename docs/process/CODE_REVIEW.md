# Code review

[Classroom feedback PR #1](https://github.com/aaronkr-2026-2/cbnu-soft-eng-software-engineering-project-group-10/pull/1) had zero submitted reviews on 13 December 2026. Peer review is pending. Record the reviewed PR, reviewer, feedback and resulting change here after review.

## Local inspection of main at 2dc3472

- The item detail page uses an inclusive lower date bound for lost reports and an upper bound for finds. Browser tests cover both directions with mocked data. Repeat with two real reports on the same date during review.
- The Dockerfile runs migrations before the API. A dashboard command override can bypass this sequence. The deployment guide now specifies an empty override after the Render exit 127 incident.
- The old README described a local-only demo. The revised instructions start database-backed accounts and reports and include a two-browser handover check.
