# Running CampusFind

Follow the [first installation and smoke test](../../README.md#run-locally). After setup, start PostgreSQL, run `npm run db:migrate` and `npm run start:dev` in backend, then `npm run dev` in frontend.

- If readiness returns 503, check DATABASE_URL and schema creation privileges. Run migrations against the same database as the API.
- If the browser blocks requests, compare its full origin with CORS_ORIGINS. Restart NestJS after changing it.
- If the client calls the wrong server, check NEXT_PUBLIC_API_URL and restart or rebuild Next.js.
- A new database has catalogs and an empty report list. Register and publish a fictional report to populate it.
