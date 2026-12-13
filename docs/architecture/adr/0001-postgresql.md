# ADR 0001 — Store reports and photos in PostgreSQL

**Accepted.** The demo needs photos to survive container replacement. The API decodes and re-encodes uploads, limits each report to three photos and stores the bytes alongside report data. This allows transactional changes and avoids depending on a container filesystem.

Object storage would reduce database growth but require coordinating database and object deletion. Revisit when backup duration or photo volume exceeds the deployment budget.
