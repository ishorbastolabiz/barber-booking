-- Edge & Fade Barbers: spam limits and name checks.
-- For a database made with setup.sql before these were added. New setups don't need it.
-- Run once in the Supabase SQL Editor. It only replaces two functions:
-- bookings, permissions and other apps' tables are not touched.

begin;

-- 1. Public view of a day: times only, no names or phones, and only the 14 bookable days
create or replace function public.get_taken_times(p_date date)
returns table (barber_id text, start_time time, end_time time)
language sql stable security definer set search_path = '' as $$
  select b.barber_id, b.start_time, b.end_time
  from public.bookings b
  where b.booking_date = p_date
    and p_date between (now() at time zone 'America/Toronto')::date
                   and (now() at time zone 'America/Toronto')::date + 13;
$$;

-- 2. The only way to create a booking (p_barber_id null = any barber)
create or replace function public.create_booking(
  p_service_id text, p_barber_id text, p_date date, p_start time,
  p_customer_name text, p_phone text
) returns table (id uuid, barber_id text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare
  v_now timestamp := now() at time zone 'America/Toronto';
  v_minutes int;
  v_open time;
  v_close time;
  v_start timestamp := p_date + p_start;
  v_end timestamp;
  v_barber text;
  v_id uuid;
  -- Spam limits
  c_max_per_phone constant int := 3;  -- upcoming bookings per phone number
  c_max_per_hour constant int := 15;  -- new bookings per hour, whole shop
begin
  select s.minutes into v_minutes from public.services s where s.id = p_service_id;
  if v_minutes is null or v_start is null then
    raise exception 'INVALID_REQUEST';
  end if;
  v_end := v_start + make_interval(mins => v_minutes);

  -- Hours by weekday (0 = Sunday). Keep in step with src/data/hours.js.
  case extract(dow from p_date)::int
    when 0 then v_open := '11:00'; v_close := '17:00';
    when 1 then raise exception 'CLOSED_DAY';
    when 6 then v_open := '09:00'; v_close := '18:00';
    else v_open := '10:00'; v_close := '20:00';
  end case;

  if v_start <= v_now then raise exception 'PAST_TIME'; end if;
  if p_date > v_now::date + 13 then raise exception 'TOO_FAR_AHEAD'; end if;
  if p_start < v_open or v_end > p_date + v_close then
    raise exception 'OUTSIDE_HOURS';
  end if;
  if mod(extract(epoch from p_start), 900) <> 0 then
    raise exception 'INVALID_REQUEST';
  end if;

  -- Refuse control and text-flipping characters, and names that only look blank.
  -- Accents and non-English names are fine.
  if p_customer_name is null
    or p_customer_name ~ '[\u0001-\u001F\u007F-\u009F\u2028-\u202E\u2066-\u2069]'
    or regexp_replace(
      p_customer_name,
      '[\s\u00A0\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u2000-\u200F\u202F\u205F-\u206F\u2800\u3000\u3164\uFE00-\uFE0F\uFEFF\uFFA0]',
      '', 'g'
    ) = ''
  then
    raise exception 'INVALID_NAME';
  end if;

  -- One booking at a time, so simultaneous requests can't dodge the limits
  perform pg_advisory_xact_lock(hashtext('barber-booking.create_booking'));
  if (
    select count(*) from public.bookings b
    where b.phone = p_phone and b.booking_date + b.start_time > v_now
  ) >= c_max_per_phone then
    raise exception 'TOO_MANY_BOOKINGS';
  end if;
  if (
    select count(*) from public.bookings b where b.created_at > now() - interval '1 hour'
  ) >= c_max_per_hour then
    raise exception 'TOO_BUSY';
  end if;

  -- Try each suitable barber; the overlap rule refuses anyone who is busy
  for v_barber in
    select b.id from public.barbers b
    where p_barber_id is null or b.id = p_barber_id
    order by b.sort_order
  loop
    begin
      insert into public.bookings
        (service_id, barber_id, booking_date, start_time, end_time, customer_name, phone)
      values
        (p_service_id, v_barber, p_date, p_start, v_end::time, btrim(p_customer_name), p_phone)
      returning bookings.id into v_id;
      return query select v_id, v_barber;
      return;
    exception when exclusion_violation then
      null; -- busy: try the next barber
    end;
  end loop;
  raise exception 'SLOT_TAKEN';
end;
$$;

commit;
