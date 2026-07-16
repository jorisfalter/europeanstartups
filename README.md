# European Startups archive

Static archive of the European Startups map that previously ran as the
Heroku app `salty-reaches-74577`. The dataset and images reflect the last
Heroku production snapshot from January 2025.

The site uses vendored MapLibre GL JS and OpenFreeMap tiles. It has no
application server, database, secrets, analytics, or build step.

## Run locally

Run:

```bash
docker compose up -d
curl http://127.0.0.1:9123/healthz
```

Open `http://127.0.0.1:9123`. Stop it with `docker compose down`.

For a quick source-only preview:

```bash
cd public
python3 -m http.server 8000 --bind 127.0.0.1
```

## Deployment

Production lives in `/opt/apps/european-startups` on VPS2. Docker binds
nginx to `127.0.0.1:9123`; Cloudflare Tunnel publishes
`https://europeanstartups.ai-tigers.com`.

Relevant branches:

- `archive/heroku-production-20250114-sanitized`: sanitized source snapshot.
- `codex/static-archive-20260716`: static deployment version.

The original Heroku app is retained with its web formation scaled to zero
as a temporary rollback source.
