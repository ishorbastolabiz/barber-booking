// Opening hours by weekday (0 = Sunday), in minutes after midnight. null = closed.
// The create_booking function in supabase/setup.sql checks the same hours: change both together.
const WEEKDAY = { open: 10 * 60, close: 20 * 60 }

export const hours = {
  0: { open: 11 * 60, close: 17 * 60 },
  1: null,
  2: WEEKDAY,
  3: WEEKDAY,
  4: WEEKDAY,
  5: WEEKDAY,
  6: { open: 9 * 60, close: 18 * 60 },
}
