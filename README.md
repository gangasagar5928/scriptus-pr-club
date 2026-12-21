# Scriptus — Student Public Relations Club

Official website and event-coordination showcase for **Scriptus**, the student-run Public Relations Club of Galgotias College of Engineering & Technology (GCET • GEI), Greater Noida.

## Live Site

- **Production URL**: https://club.scriptus-gcet.workers.dev
- **Contact**: `Scriptus.gcet@gmail.com`
- **Location**: Student Activity Centre, GCET Campus, Knowledge Park II, Greater Noida, UP 201310

## Stack

- Next.js 14 (App Router, static export via `scripts/build-static.js`)
- Tailwind CSS (`Newsreader`, `Inter`, `JetBrains Mono`)
- Cloudflare Workers Static Assets

## Scripts

```bash
# Start local development server (port 3005)
npm run dev

# Build clean public static export into out/
npm run build:static

# Standard Next.js build and server
npm run build
npm start
```
