"use client";

import { useEffect, useMemo, useState } from "react";
import { packing } from "@/data/packing";

const STORAGE_KEY = "yosetahoe-packing";

export function PackingList() {
  const allIds = useMemo(
    () => packing.flatMap((c) => c.items.map((i) => i.id)),
    [],
  );
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked, ready]);

  const doneCount = allIds.filter((id) => checked[id]).length;

  function toggle(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function reset() {
    setChecked({});
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="font-stamp text-2xl text-stamp">
          {doneCount} / {allIds.length} packed
        </p>
        <button
          type="button"
          onClick={reset}
          className="font-display border border-ink/20 bg-paper-warm px-3 py-2 text-[11px] tracking-[0.14em] text-ink-soft hover:border-stamp hover:text-stamp"
        >
          Reset checks
        </button>
      </div>

      {packing.map((category, index) => (
        <section
          key={category.id}
          className="animate-journal map-fold border border-ink/10 bg-paper-warm/60 p-5"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <h2 className="font-display text-xl tracking-[0.12em] text-pine">
            {category.title}
          </h2>
          <ul className="mt-4 space-y-2">
            {category.items.map((item) => {
              const on = Boolean(checked[item.id]);
              return (
                <li key={item.id}>
                  <label className="flex cursor-pointer items-start gap-3 text-base leading-snug">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(item.id)}
                      className="mt-1 size-4 accent-pine"
                    />
                    <span
                      className={
                        on ? "text-granite-light line-through" : "text-ink"
                      }
                    >
                      {item.label}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
