import { currentStreak, longestStreak, todayKey, weekCompletionRate } from "../utils/date";
import StampRow from "./StampRow";

const BORDER = {
  brass: "border-brass-500/30",
  sage: "border-sage-500/30",
  rust: "border-rust/30",
};

const TEXT = {
  brass: "text-brass-400",
  sage: "text-sage-400",
  rust: "text-rust",
};

export default function HabitCard({ habit, onToggle, onRemove }) {
  const streak = currentStreak(habit.log);
  const longest = longestStreak(habit.log);
  const rate = weekCompletionRate(habit.log);
  const doneToday = !!habit.log[todayKey()];

  return (
    <div
      className={`rise bg-pine-800/60 border ${BORDER[habit.color]} rounded-xl p-5 backdrop-blur-sm`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl text-paper">{habit.name}</h3>
          <p className="text-xs text-paper/40 mt-0.5">
            entry opened {habit.createdAt}
          </p>
        </div>
        <button
          onClick={onRemove}
          className="text-paper/30 hover:text-rust text-xs uppercase tracking-wide transition-colors"
        >
          close
        </button>
      </div>

      <div className="flex items-baseline gap-4 mt-4 mb-3">
        <div>
          <span className={`font-mono text-3xl font-semibold ${TEXT[habit.color]}`}>
            {streak}
          </span>
          <span className="text-paper/40 text-xs ml-1.5">day streak</span>
        </div>
        <div className="text-paper/40 text-xs">
          longest <span className="font-mono text-paper/70">{longest}</span>
        </div>
        <div className="text-paper/40 text-xs">
          this week <span className="font-mono text-paper/70">{rate}%</span>
        </div>
      </div>

      <StampRow
        log={habit.log}
        color={habit.color}
        onToggle={(key) => onToggle(habit.id, key)}
      />

      {!doneToday && (
        <button
          onClick={() => onToggle(habit.id, todayKey())}
          className={`mt-4 w-full text-sm py-2 rounded-lg border ${BORDER[habit.color]} ${TEXT[habit.color]} hover:bg-pine-700/50 transition-colors font-medium`}
        >
          stamp today
        </button>
      )}
    </div>
  );
}
