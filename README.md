# Edge & Fade Barbers: Online Booking

Customers book a haircut at `/`. The owner manages the day's bookings at `/admin`.

See [docs/PRD.md](docs/PRD.md) for what the app should do.

```
npm install
npm run dev
```

## Setup

1. Create `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Add the same two variables in Vercel.
2. Run `supabase/setup.sql` once in the Supabase SQL Editor.
3. In Supabase, go to Authentication > Users > Add user and create the owner's account.
4. In the SQL Editor, make that account an owner. It should return one row:

```sql
insert into public.owners (user_id)
select id from auth.users where email = 'you@example.com'
returning user_id;
```

Opening hours are in two places: `src/data/hours.js` and the `create_booking` function in `supabase/setup.sql`. Change both together.
