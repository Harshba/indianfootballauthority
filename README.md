# Indian Football Authority

A football authority website built with Next.js, React, TypeScript, and MongoDB. The application
includes public event pages, contact and license application forms, private document storage, and
admin-protected APIs.

## Requirements

- Node.js 20.9 or later
- npm
- A MongoDB deployment

## Run locally

```bash
npm ci
cp .env.example .env.local
```

Set the environment variables in `.env.local`, then start the application:

```bash
npm run dev
```

The website is available at `http://localhost:3000`. The API is served by the same Next.js
application; check database readiness at `http://localhost:3000/api/health`.

## Environment variables

- `MONGODB_URI` and `MONGODB_DB` configure MongoDB.
- `ADMIN_API_KEY` protects event mutations and contact/license management APIs. Keep this key
  private and send it as a bearer token from trusted server-side clients only.
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL` enable email notifications. Configure a verified sender
  with Resend. `ADMIN_NOTIFICATION_EMAIL` optionally overrides the notification recipient.

Never commit `.env.local` or production credentials. `.env.example` contains placeholders only.

## API

See [API.md](./API.md) for public endpoints, protected admin routes, request formats, and upload
limits. License documents are stored in MongoDB GridFS and downloaded through an authenticated API
route.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```
