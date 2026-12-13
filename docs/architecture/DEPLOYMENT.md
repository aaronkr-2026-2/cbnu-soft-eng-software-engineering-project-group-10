# Deployment

[CampusFind on Vercel](https://campusfinding.vercel.app/) · [Render readiness](https://cbnu-soft-eng-software-engineering.onrender.com/health/ready)

1. Provision PostgreSQL on Neon. Store its TLS connection string as DATABASE_URL only in the Render service environment.
2. Deploy the backend directory as a Docker web service with its Dockerfile. Leave Docker Command empty. The image runs migrations and then starts NestJS on the assigned port. An incorrectly quoted override previously produced exit 127.
3. Set CORS_ORIGINS to the exact frontend origin, such as `https://campusfinding.vercel.app`, without a trailing slash. Configure the health check at `/health/ready`.
4. On Vercel choose the frontend directory and Next.js. Set NEXT_PUBLIC_API_URL to `https://cbnu-soft-eng-software-engineering.onrender.com` and rebuild. Check that both deployments use the intended revisions if their Git sources differ.
5. Check the page title and readiness response. Verify registration and a report search in a test environment before promoting changes.

If readiness fails, inspect migration and database connectivity logs. A running process alone does not prove the tables exist. Before rolling back an image, check that it supports the applied schema.
