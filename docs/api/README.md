# HTTP API

Local origin is `http://127.0.0.1:3001`. Start with public `GET /catalogs` and `GET /reports?status=open&limit=12`. Pass the returned next_cursor as cursor to request another page with the same filters.

1. [Accounts](../../backend/API.md) — register, log in and send `Authorization: Bearer <access_token>` for private requests.
2. [Reports and images](../../backend/REPORTS_API.md) — create, filter, edit, upload and mark recovered.
3. [Private conversations](../../backend/CHAT_API.md) — create rooms, fetch history and subscribe to updates.

Use `GET /health/live` for process health and `GET /health/ready` to verify required database tables. A 401 requires a valid session. Respect Retry-After on throttled requests.
