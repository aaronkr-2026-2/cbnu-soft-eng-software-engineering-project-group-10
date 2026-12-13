# CampusFind

A lost-and-found service for Chungbuk National University. Browse reports, filter by place and date, compare possible matches and contact a finder privately.

[Open CampusFind](https://campusfinding.vercel.app/) | [API readiness](https://cbnu-soft-eng-software-engineering.onrender.com/health/ready) | [Documentation](docs/README.md)

## Run locally

Install Node.js 24 with npm and start PostgreSQL 17. Start in the repository root. The example uses PowerShell and PostgreSQL command-line tools. On macOS or Linux use `cp` in place of `Copy-Item`.

Create an empty database using a role that can create schemas and tables. For a first installation run:

```powershell
createdb -U postgres -h 127.0.0.1 campusfind
cd backend
npm ci
Copy-Item .env.example .env
```

Edit `backend/.env`. Set `DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@127.0.0.1:5432/campusfind` with your role and URL-encoded password. Keep the other defaults. In the same terminal run:

```sh
npm run db:migrate
npm run start:dev
```

Check that http://127.0.0.1:3001/health/ready returns `{"status":"ok"}`. Open a second terminal in the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open http://localhost:3000. If localhost resolves to IPv6 only, set `NEXT_PUBLIC_API_URL=http://127.0.0.1:3001` in `frontend/.env.local` and restart Next.js.

Register a fictional student, sign in and post a lost item. Search for its title under Browse items. Use another account in a private browser window to start a conversation. In the original window, open My posts and mark the item recovered. Stop both servers with Ctrl+C.

## Team

- Mai Van Tan Thanh (TanThanh1603) — frontend and integration
- Phan Luu Tung (titung77) — backend and PostgreSQL

## License

The contributors reserve rights to the original project. See [LICENSE](LICENSE).

## AI use

The team used ChatGPT and Codex for planning, implementation, debugging, tests and documentation. The [collaboration log](AI_LOG.md) records decisions, corrections and verification limits.
