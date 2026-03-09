# CINE-AI

CINE-AI is a cinematic discovery app built with Next.js. It combines conversational movie recommendations, a personal movie journal, a watchlist, and poster-backed discovery across regional and global cinema.

## Local development

1. Install dependencies.
2. Copy `.env.example` to `.env` and fill in the values you want to use.
3. Run `npm run db:generate`.
4. Run `npm run dev`.

The local defaults use:
- `DATA_DIR=./data`
- `DATABASE_URL=file:./prisma/dev.db`

## Production deployment

This app is not a good fit for serverless-only deployment right now because it persists:
- user accounts in `users.json`
- journal/watchlist data in `journal.json`
- movie catalog data in SQLite

The safest deployment path is a container host with a persistent disk, such as Render, Railway with volumes, or a VM.

### Environment variables

Set these in production:

```env
SESSION_SECRET="replace-with-a-long-random-secret"
TMDB_API_KEY="your_tmdb_key"
OMDB_API_KEY="optional"
DATA_DIR="/data"
DATABASE_URL="file:/data/cine-ai.db"
```

### Docker deployment

Build and run locally with Docker:

```bash
docker build -t cine-ai .
docker run -p 3000:3000 \
  -e SESSION_SECRET="replace-this" \
  -e TMDB_API_KEY="your_tmdb_key" \
  -e DATA_DIR="/data" \
  -e DATABASE_URL="file:/data/cine-ai.db" \
  -v cine-ai-data:/data \
  cine-ai
```

The production start command automatically:
- creates the data directory
- runs `prisma db push`
- starts Next.js on the assigned port

### Render deployment

A starter `render.yaml` is included for Docker-based deployment with a persistent disk mounted at `/data`.

On Render:
1. Create a new Web Service from this repo.
2. Choose the `render.yaml` blueprint.
3. Add real values for `SESSION_SECRET` and `TMDB_API_KEY`.
4. Deploy.

## Notes

- If you want Vercel later, the next step is migrating auth and journal storage from JSON files to Postgres or another hosted database.
- Poster enrichment is best run with the TMDb key configured.
