import { useHabits } from "./hooks/useHabits";
import AddHabitForm from "./components/AddHabitForm";
import HabitCard from "./components/HabitCard";
import { currentStreak } from "./utils/date";

function EmptyState() {
  return (
    <div className="text-center py-20 rise">
      <p className="font-display text-2xl text-paper/60 mb-2">
        The ledger is blank.
      </p>
      <p className="text-paper/35 text-sm">
        Open your first entry above — a habit worth stamping daily.
      </p>
    </div>
  );
}

export default function App() {
  const { habits, addHabit, removeHabit, toggleDay } = useHabits();

  const activeStreaks = habits.map((h) => currentStreak(h.log));
  const longestActive = activeStreaks.length ? Math.max(...activeStreaks) : 0;
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-5 py-12">
        <header className="mb-10 flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-brass-400 text-xs uppercase tracking-[0.2em] mb-2">
              {today}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-paper">
              The Ledger
            </h1>
            <p className="text-paper/40 text-sm mt-2 max-w-md">
              Every day kept is a stamp in the book. Consistency is the only
              signature that matters.
            </p>
          </div>
          {habits.length > 0 && (
            <div className="text-right">
              <span className="font-mono text-3xl text-brass-400">
                {longestActive}
              </span>
              <p className="text-paper/40 text-xs uppercase tracking-wide">
                best active streak
              </p>
            </div>
          )}
        </header>

        <div className="mb-8">
          <AddHabitForm onAdd={addHabit} />
        </div>

        {habits.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-4">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={toggleDay}
                onRemove={() => removeHabit(habit.id)}
              />
            ))}
          </div>
        )}

        <footer className="text-center text-paper/25 text-xs mt-16">
          Kept locally in your browser — no account, no server.
        </footer>
      </div>
    </div>
  );
}
