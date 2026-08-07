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
    <div className="space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <p className="label text-ink">
          {doneCount} / {allIds.length}
        </p>
        <button
          type="button"
          onClick={reset}
          className="label link-underline text-sage hover:text-ink"
        >
          Reset
        </button>
      </div>

      {packing.map((category) => (
        <section key={category.id}>
          <h2 className="font-display text-2xl tracking-tight text-ink">
            {category.title}
          </h2>
          <ul className="mt-5 space-y-3 border-t border-line pt-5">
            {category.items.map((item) => {
              const on = Boolean(checked[item.id]);
              return (
                <li key={item.id}>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(item.id)}
                      className="mt-1.5 size-4 accent-[var(--accent)]"
                    />
                    <span
                      className={
                        on ? "text-sage line-through" : "text-ink"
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
