// Local-date (not UTC) keys so streaks match the user's own calendar day.
export function toKey(date) {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayKey() {
  return toKey(new Date());
}

export function daysAgoKey(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return toKey(d);
}

// Returns an array of the last `count` day-keys, oldest first, today last.
export function lastNDays(count) {
  const out = [];
  for (let i = count - 1; i >= 0; i--) out.push(daysAgoKey(i));
  return out;
}

export function weekdayLabel(key) {
  const d = new Date(key + "T00:00:00");
  return d.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 1);
}

export function dayNumLabel(key) {
  const d = new Date(key + "T00:00:00");
  return d.getDate();
}

// Current streak: consecutive completed days counting back from today.
// If today isn't logged yet, the streak still counts back from yesterday
// so a habit doesn't look "broken" before the day is even over.
export function currentStreak(log) {
  let streak = 0;
  let cursor = new Date();
  if (!log[toKey(cursor)]) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (log[toKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function longestStreak(log) {
  const keys = Object.keys(log).filter((k) => log[k]).sort();
  if (keys.length === 0) return 0;
  let longest = 1;
  let run = 1;
  for (let i = 1; i < keys.length; i++) {
    const prev = new Date(keys[i - 1] + "T00:00:00");
    const cur = new Date(keys[i] + "T00:00:00");
    const diff = (cur - prev) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      run += 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
  }
  return longest;
}

export function weekCompletionRate(log) {
  const days = lastNDays(7);
  const done = days.filter((k) => log[k]).length;
  return Math.round((done / 7) * 100);
}
