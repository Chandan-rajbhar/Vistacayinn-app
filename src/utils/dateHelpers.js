export function formatDateShort(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatDateFull(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getNightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn + 'T00:00:00');
  const end = new Date(checkOut + 'T00:00:00');
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function isDateInBlockedRange(dateStr, blockedRanges = []) {
  for (const [start, end] of blockedRanges) {
    if (dateStr >= start && dateStr < end) return true;
  }
  return false;
}

export function hasBlockedOverlap(checkIn, checkOut, blockedRanges = []) {
  if (!checkIn || !checkOut) return false;
  for (const [start, end] of blockedRanges) {
    if (checkIn < end && checkOut > start) return true;
  }
  return false;
}
