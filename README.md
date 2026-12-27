# Edge & Fade Barbers: Online Booking

A working demo of online booking for Edge & Fade Barbers, a fictional barber shop in Toronto.
Customers book a haircut at `/`. The owner manages the day's bookings at `/admin`.

**Live:** https://barber-booking-one-xi.vercel.app

See [docs/PRD.md](docs/PRD.md) for what the app should do.

```
npm install
npm run dev
```

## Setup

1. Create `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Add the same two variables in Vercel.
2. Run `supabase/setup.sql` once in the Supabase SQL Editor.
3. In Supabase, go to Authentication > Users > Add user and create the owner's account. Use a long password that isn't used anywhere else. If it says the email already exists, stop: someone else may have registered it.
4. Open the user you just created and copy its User UID. In the SQL Editor, make that account an owner:

```sql
insert into public.owners (user_id) values ('paste-the-user-uid-here');
```

Always use the UID, not the email: anyone can sign up with any email.

If your database was set up before `supabase/security-update.sql` existed, run that file once in the SQL Editor too.

The spam limits (bookings per phone and per hour) are at the top of `create_booking`.

Opening hours are in two places: `src/data/hours.js` and the `create_booking` function in `supabase/setup.sql`. Change both together.
