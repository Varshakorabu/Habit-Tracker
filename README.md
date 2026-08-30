# The Ledger — Habit Tracker

A habit tracker styled like a hand-kept logbook: every completed day gets a
stamp, and streaks read like entries in a ledger rather than checkboxes on
a grid.

![stack](https://img.shields.io/badge/React-18-149eca) ![stack](https://img.shields.io/badge/Vite-7-646cff) ![stack](https://img.shields.io/badge/TailwindCSS-3-38bdf8)

## Features

- **Add habits** with a name and an ink color (brass, moss, or rust)
- **Stamp days** — tap any of the last 14 days to mark it done or undo it
- **Streak tracking** — current streak, longest streak, and this week's
  completion rate per habit
- **Persistent** — everything is saved to `localStorage`, no backend needed
- **Responsive** — works down to mobile width

## Tech stack

- React 18 + Vite
- Tailwind CSS
- No external state library — a single `useHabits` hook wraps `localStorage`

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    AddHabitForm.jsx   — form to open a new habit entry
    HabitCard.jsx      — one habit's streak stats + stamp row
    StampRow.jsx       — the 14-day tappable stamp visual
  hooks/
    useHabits.js       — localStorage-backed state + streak actions
  utils/
    date.js            — date-key helpers and streak math
  App.jsx
  index.css
```

## Possible next steps

- Export/import habit data as JSON
- Monthly calendar view instead of a rolling 14-day window
- Reminders via the Notifications API
- Dark/light theme toggle
