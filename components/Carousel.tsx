"use client";
import { useEffect, useRef, useState } from "react";

type Slide = { image: string; title: string; subtitle: string };

export default function Carousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const go = (n: number) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 3500);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > 40) {
        go(dx < 0 ? i + 1 : i - 1);
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <section
      className="relative h-[100svh] min-h-[520px] overflow-hidden bg-[#1f291c] select-none"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((s, n) => (
        <div
          key={n}
          className={`absolute inset-0 grid place-items-center bg-cover bg-center px-6 pt-16 pb-12 text-center text-white transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
            n === i ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(22,32,20,.42),rgba(22,32,20,.58)), url(${s.image})`,
          }}
          aria-hidden={n !== i}
        >
          <div className="max-w-3xl">
            <h1 className="mx-auto mb-3 max-w-[16ch] font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {s.title}
            </h1>
            <p className="mx-auto max-w-[46ch] text-base leading-relaxed text-white/92 sm:text-lg md:text-xl">
              {s.subtitle}
            </p>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="absolute top-1/2 left-4 hidden h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/18 text-3xl leading-none text-white backdrop-blur-md transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:grid"
        onClick={() => go(i - 1)}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        className="absolute top-1/2 right-4 hidden h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/18 text-3xl leading-none text-white backdrop-blur-md transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:grid"
        onClick={() => go(i + 1)}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-1">
        {slides.map((_, n) => (
          <button
            key={n}
            type="button"
            onClick={() => go(n)}
            aria-label={`Slide ${n + 1}`}
            className="flex h-10 cursor-pointer items-center justify-center px-1.5"
          >
            <span
              className={`block h-2.5 rounded-full transition-all duration-300 ${
                n === i ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/75"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
