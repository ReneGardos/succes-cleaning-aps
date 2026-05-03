# Succes Cleaning APS

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_Bny4czxSAZK6AWSASwUlYF0bHnYA)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Backend

The project includes a server-side backend through Next.js API routes:

- `POST /api/contact` receives contact form submissions, validates the payload, rate-limits repeated requests, stores the lead, and optionally sends it to a webhook.
- `GET /api/leads` returns stored contact leads and requires `Authorization: Bearer <ADMIN_API_TOKEN>`.
- `GET /api/health` returns a simple health check for uptime monitoring.

Create a local environment file before using admin features:

```bash
cp .env.example .env.local
```

Then set a long random `ADMIN_API_TOKEN`.

By default, contact leads are saved to `data/contact-leads.json` for local or self-hosted deployments. Set `CONTACT_WEBHOOK_URL` to forward new leads to Zapier, Make, Slack workflows, a CRM, or an email automation service.

Example admin request:

```bash
curl -H "Authorization: Bearer $ADMIN_API_TOKEN" http://localhost:3000/api/leads
```

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

<a href="https://v0.app/chat/api/kiro/clone/ReneGardos/book-translation-service" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>
