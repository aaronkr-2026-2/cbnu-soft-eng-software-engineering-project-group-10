# Service boundaries

Two developers maintain a Next.js client and one modular NestJS API. Splitting accounts, reports and conversations into independently deployed services would introduce network failures during ownership checks and complicate atomic creation of rooms and members. PostgreSQL transactions and one release keep those operations easy to test. If photo processing starts delaying chat, measure upload latency and CPU first. An image worker would need durable jobs, retry-safe writes and a visible pending state.
