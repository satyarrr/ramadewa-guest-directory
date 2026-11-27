"use client";
import { useState } from "react";

type Place = {
  name: string;
  note: string;
  query: string;
  category?: string | string[];
  link?: string;
};
type Tab = { id: string; label: string; categories?: string[] };
type Props = { tabs: Tab[]; places: Record<string, Place[]> };

const searchLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export default function NearbyMap({ tabs, places }: Props) {
  const [tab, setTab] = useState(tabs[0].id);
  const [cat, setCat] = useState("All");

  const current = tabs.find((t) => t.id === tab)!;
  const all = places[tab] ?? [];
  const list =
    cat === "All" ? all : all.filter((p) => [p.category].flat().includes(cat));

  const pickTab = (id: string) => {
    setTab(id);
    setCat("All");
  };

  return (
    <div>
      {/* Main category tabs — horizontally scrollable on narrow mobile screens */}
      <div
        className="-mx-5 mb-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        role="tablist"
      >
        {tabs.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => pickTab(t.id)}
              className={`min-h-[44px] shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                active
                  ? "border-brand bg-brand text-white shadow-xs"
                  : "border-line bg-white/80 text-ink hover:border-brand/50 hover:bg-white"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Sub-category filter chips */}
      {current.categories && (
        <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {["All", ...current.categories].map((c) => {
            const active = c === cat;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`min-h-[36px] shrink-0 cursor-pointer rounded-full border px-3.5 py-1 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  active
                    ? "border-brand bg-brand/15 text-ink"
                    : "border-line bg-transparent text-muted hover:border-brand/40 hover:text-ink"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      )}

      {/* Places grid */}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.length === 0 && (
          <li className="col-span-full rounded-2xl border border-dashed border-line bg-white/60 p-8 text-center text-sm text-muted">
            No places in this category yet.
          </li>
        )}
        {list.map((p) => (
          <li
            key={p.name}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-4 shadow-2xs transition hover:border-brand/45 sm:p-5"
          >
            <div>
              <strong className="block text-base font-semibold text-ink">
                {p.name}
              </strong>
              <span className="mt-1 block text-sm leading-snug text-muted">
                {p.note}
              </span>
            </div>
            <a
              className="inline-flex min-h-[40px] w-fit items-center justify-center rounded-full border border-brand px-4 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              href={p.link ?? searchLink(p.query)}
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
