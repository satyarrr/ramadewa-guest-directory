"use client";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About the villa" },
  { href: "#nearby", label: "Nearby" },
];

export default function Navbar({ name }: { name: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-line/70 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            className="grid h-11 w-11 cursor-pointer place-content-center gap-1.5 rounded-lg text-ink transition hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="block h-0.5 w-6 rounded-full bg-ink" />
            <span className="block h-0.5 w-6 rounded-full bg-ink" />
            <span className="block h-0.5 w-6 rounded-full bg-ink" />
          </button>

          <a
            href="#top"
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <img
              src="/images/logo.png"
              alt=""
              className="block h-10 w-auto"
            />
            <span className="font-display text-lg font-bold tracking-tight text-ink">
              {name}
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-semibold text-ink transition hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Spacer on mobile to keep logo visually balanced on the right */}
          <span className="hidden" aria-hidden="true" />
        </div>
      </header>

      <div
        className={`fixed inset-0 z-60 bg-ink/45 transition-opacity duration-200 motion-reduce:transition-none md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />

      <nav
        className={`fixed inset-y-0 left-0 z-70 flex w-[min(300px,82vw)] flex-col bg-paper px-6 pt-5 pb-8 shadow-xl transition-transform duration-300 ease-out motion-reduce:transition-none md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!open}
        aria-label="Mobile navigation"
      >
        <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-2.5">
            <img src="/images/logo.png" alt="" className="block h-9 w-auto" />
            <span className="font-display text-base font-bold tracking-tight text-ink">
              {name}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-2xl leading-none text-ink transition hover:bg-brand-soft"
          >
            ×
          </button>
        </div>

        <div className="flex flex-col">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 font-display text-xl font-semibold text-ink transition hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
