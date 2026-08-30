import { useState } from "react";

const COLORS = [
  { key: "brass", label: "brass ink", dot: "bg-brass-500" },
  { key: "sage", label: "moss ink", dot: "bg-sage-500" },
  { key: "rust", label: "rust ink", dot: "bg-rust" },
];

export default function AddHabitForm({ onAdd }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("brass");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name, color);
    setName("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-pine-800/60 border border-paper/10 rounded-xl p-5 flex flex-col sm:flex-row gap-3 sm:items-center"
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Open a new entry — e.g. Read 20 pages"
        className="flex-1 bg-pine-900/60 border border-paper/10 rounded-lg px-4 py-2.5 text-paper placeholder:text-paper/30 outline-none focus:border-brass-500/60 transition-colors"
      />
      <div className="flex items-center gap-2">
        {COLORS.map((c) => (
          <button
            type="button"
            key={c.key}
            onClick={() => setColor(c.key)}
            title={c.label}
            className={`w-6 h-6 rounded-full ${c.dot} transition-transform ${
              color === c.key ? "ring-2 ring-offset-2 ring-offset-pine-800 ring-paper/70 scale-110" : "opacity-50"
            }`}
          />
        ))}
      </div>
      <button
        type="submit"
        className="bg-brass-500 text-pine-950 font-semibold px-5 py-2.5 rounded-lg hover:bg-brass-400 transition-colors whitespace-nowrap"
      >
        Open entry
      </button>
    </form>
  );
}
