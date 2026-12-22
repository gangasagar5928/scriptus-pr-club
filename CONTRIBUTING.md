# Contributing to Scriptus PR Club

Contributions, bug fixes, and documentation improvements are welcome.

## Local Setup

Prerequisites: Node.js 20+, npm.

```bash
git clone https://github.com/gangasagar5928/scriptus-pr-club.git
cd scriptus-pr-club
npm ci
npm run dev
```

## Verification Before PR

```bash
npm run lint
npm run build
```

For static export builds:

```bash
npm run build:static
```

## Guidelines

1. Keep TypeScript types strict and avoid `any` unless justified.
2. Never commit Firebase service accounts, `.env` secrets, or API keys.
3. Keep PRs focused on a single feature or fix and note any UI changes clearly.

## Issues & Pull Requests

Open an issue for bugs or major layout changes, then submit a PR against `main`.
