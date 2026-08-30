import { dayNumLabel, lastNDays, todayKey, weekdayLabel } from "../utils/date";

const INK = {
  brass: { fill: "fill-brass-500", ring: "ring-brass-400", text: "text-brass-400" },
  sage: { fill: "fill-sage-500", ring: "ring-sage-400", text: "text-sage-400" },
  rust: { fill: "fill-rust", ring: "ring-rust", text: "text-rust" },
};

export default function StampRow({ log, color, onToggle, days = 14 }) {
  const keys = lastNDays(days);
  const today = todayKey();
  const ink = INK[color] ?? INK.brass;

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
      {keys.map((key) => {
        const done = !!log[key];
        const isToday = key === today;
        return (
          <button
            key={key}
            onClick={() => onToggle(key)}
            title={key}
            className="flex flex-col items-center gap-1 shrink-0 group"
          >
            <span className="text-[10px] uppercase tracking-wide text-paper/40">
              {weekdayLabel(key)}
            </span>
            <svg
              viewBox="0 0 32 32"
              className={`w-7 h-7 transition-transform group-active:scale-90 ${
                done ? "stamp-animate" : ""
              } ${isToday ? `drop-shadow-[0_0_3px_rgba(212,162,76,0.5)]` : ""}`}
            >
              <circle
                cx="16"
                cy="16"
                r="13"
                className={
                  done
                    ? ink.fill
                    : "fill-transparent stroke-paper/25"
                }
                strokeWidth={done ? 0 : 1.5}
                strokeDasharray={done ? "0" : "3 3"}
              />
              {done && (
                <path
                  d="M10 16.5l4 4 8-9"
                  stroke="#10231C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              )}
            </svg>
            <span
              className={`text-[10px] ${
                isToday ? `${ink.text} font-semibold` : "text-paper/30"
              }`}
            >
              {dayNumLabel(key)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
