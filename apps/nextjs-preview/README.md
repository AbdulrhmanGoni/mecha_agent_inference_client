# Mecha Agent inference client (`Next.js` Preview)

An app to preview the `Next.js` package of the Mecha Agent inference client

## Setup

Copy the example environment file and fill in your agent details:

```bash
cp .env.example .env
```

- `AGENT_ID`: UUID of the Mecha Agent to preview. The API route handler reads it on the server, so no agent ID is hardcoded in the page.
- `MECHA_AGENT_API_KEY`: Optional API key for private agents.
- `SERVER_HOST_URL`: Origin of the Mecha Agent inference server.

Restart the dev server after changing `.env`:

```bash
pnpm dev
```
