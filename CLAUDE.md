# Edge & Fade Barbers: Online Booking

Customers book a haircut on their phone in under a minute, no account needed.
The owner logs in at `/admin` to see and cancel the day's bookings.

Source of truth: [docs/PRD.md](docs/PRD.md). Read it before building any feature.

## Tech stack
- React + Vite, react-router-dom
- Supabase (database and owner login)
- Deployed on Vercel

## Commands
- `npm run dev`: start the dev server
- `npm run build`: production build

## Rules
- Never put keys in code. They live in `.env.local` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
- Never edit `dist`.
- Mobile first.
- Use the brand colours from the PRD: charcoal `#17191c`, white, red accent `#ff4136`.
- Keep components small, one per file.
- Ask me before adding new npm packages.
- The Supabase project is shared with other apps. Never change the `notes`, `profiles` or `links` tables.

## Build order
1. Build all screens with fake data from `src/data/fakeData.js`.
2. Connect Supabase later, once the screens are done.
