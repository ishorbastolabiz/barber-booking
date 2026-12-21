# Edge & Fade Barbers: Online Booking (PRD v1)

## Goal
Let customers book a haircut online in under a minute, and let the owner see and manage the day's bookings. Matches the existing site: https://ishorbastolabiz.github.io/barber-landing/

## Users
- Customer: books on their phone, no account needed.
- Owner: logs in to see and cancel bookings.

## Customer flow
1. Pick a service (name, price, length).
2. Pick a barber, or "Any barber".
3. Pick a day (next 14 days, open days only).
4. Pick a free time slot (taken slots are hidden).
5. Enter name and phone number, then confirm.
6. See a confirmation screen with all the details.

## Owner dashboard (/admin, login required)
- See bookings for a chosen day, grouped by barber, in time order.
- Cancel a booking (the slot becomes free again).

## Data
- Services: Classic Cut $38 (30 min), Skin Fade $45 (45 min), Beard Trim $25 (30 min), Hot Towel Shave $42 (30 min), Cut & Beard $60 (60 min), Kids Cut $28 (30 min).
- Barbers: Marco, Jay, Dev.
- Hours: Mon closed. Tue-Fri 10 am-8 pm. Sat 9 am-6 pm. Sun 11 am-5 pm.
- Slots every 15 minutes. A booking blocks its full length for that barber.
- Bookings: service, barber, date, start time, customer name, phone, created time.

## Rules
- No double bookings for the same barber and time.
- Can't book in the past or on closed days.
- The whole appointment must finish by closing time.
- Appointments must finish by closing time.
- Customers' names and phone numbers are never visible to the public, only to the owner.

## Look
Same brand as the site: charcoal #17191c, white, red accent #ff4136. Mobile first, big tap targets.

## Out of scope for v1
Payments, email/SMS reminders, customer accounts, customers rescheduling themselves.

## Done when
A customer can book on a phone, the slot disappears for others, and the owner sees it in /admin. Live on Vercel.