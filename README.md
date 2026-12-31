# GOODCY STORE

A responsive app marketplace built with Next.js and Supabase.

## Website foundation
- Responsive app discovery interface and search
- Live catalogue of approved apps from Supabase
- Category filtering and featured-first sorting
- Developer call-to-action
- PWA manifest and performance-conscious UI
- No invented sample listings; empty catalogue states are explicit

## Environment
Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never expose a service-role key in browser code.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm start
```

## Roadmap
This is the first public website foundation. Developer onboarding, app uploads, malware scanning, secure signed downloads, reviews, admin moderation, native mobile apps and store publication pipelines remain to be implemented and tested.