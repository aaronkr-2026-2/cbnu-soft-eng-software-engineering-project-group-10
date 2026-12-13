# Architecture

```mermaid
flowchart LR
  Web["Next.js on Vercel"] -->|HTML and JS| Browser
  Browser -->|HTTPS with JSON or photos| API["NestJS on Render"]
  API -->|Authenticated event stream| Browser
  API --> Auth[Accounts]
  API --> Reports[Reports and photos]
  API --> Chat[Conversations]
  Auth --> DB[(Neon PostgreSQL)]
  Reports --> DB
  Chat --> DB
```

The browser uses the public API origin compiled into the frontend. NestJS checks the bearer session before accepting a write. Report ownership and room membership are checked on the server. The browser refreshes message history after a stream event.

## Critique

A single database lets registration and room creation commit related rows together. Image bytes compete with messages for storage and backup time. Measure image volume before introducing object storage. The HTTP middleware caps concurrent requests at 64 per process. Long-lived streams consume slots until connections close. Track active streams and 503 responses before scaling.

[Schema](../../backend/DATABASE.md) · [Local benchmark limits](../../backend/BENCHMARK_RESULTS.md)
