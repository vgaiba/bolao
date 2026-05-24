/* ============================================================ */
/* DATE UTILS                                                     */
/* ============================================================ */

/** Get start of week (Monday) for a given date */
function startOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();                  // 0=dom, 1=seg, ..., 6=sab
  const diff = day === 0 ? -6 : 1 - day;   // back to Monday
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Add n days to a date */
function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

/** Format as YYYY-MM-DD */
function isoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Check if two dates are the same day */
function sameDay(a, b) {
  return isoDate(a) === isoDate(b);
}

/** Days difference from today (negative = past, 0 = today, positive = future) */
function dayDiffFromToday(date, today) {
  const a = new Date(date); a.setHours(0, 0, 0, 0);
  const b = new Date(today || new Date()); b.setHours(0, 0, 0, 0);
  return Math.round((a - b) / (1000 * 60 * 60 * 24));
}

/** Check if a match date is today */
function isToday(dateStr) {
  return dateStr === isoDate(new Date());
}

/** Check if a match date is in the past */
function isPast(dateStr) {
  return dateStr < isoDate(new Date());
}

/** Check if a match date is in the future */
function isFuture(dateStr) {
  return dateStr > isoDate(new Date());
}

/** Get the current ISO date */
function todayISO() {
  return isoDate(new Date());
}
