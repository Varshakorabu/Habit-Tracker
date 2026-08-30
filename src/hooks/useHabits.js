import { useEffect, useState } from "react";
import { todayKey } from "../utils/date";

const STORAGE_KEY = "ledger.habits.v1";

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function useHabits() {
  const [habits, setHabits] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  function addHabit(name, color) {
    const habit = {
      id: crypto.randomUUID(),
      name: name.trim(),
      color,
      createdAt: todayKey(),
      log: {},
    };
    setHabits((prev) => [habit, ...prev]);
  }

  function removeHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  function toggleDay(id, dayKey) {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const log = { ...h.log };
        if (log[dayKey]) {
          delete log[dayKey];
        } else {
          log[dayKey] = true;
        }
        return { ...h, log };
      })
    );
  }

  return { habits, addHabit, removeHabit, toggleDay };
}
