import Carousel from "@/components/Carousel";
import Navbar from "@/components/Navbar";
import NearbyMap from "@/components/NearbyMap";
import { villa, slides, about, nearby } from "@/data/villa";

const wa = (text: string) =>
  `https://wa.me/${villa.whatsapp}?text=${encodeURIComponent(text)}`;

export default function Home() {
  return (
    <main id="top">
      <Navbar name={villa.name} />

      {/* 1. Hero Carousel */}
      <Carousel slides={slides} />

      {/* 2. About the Villa */}
      <section id="about" className="scroll-mt-16 py-14 sm:py-20 md:py-24">
        <div className="mx-auto grid max-w-[1080px] items-start gap-10 px-5 sm:px-6 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <div>
            <h2 className="mb-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {about.title}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-ink/90 sm:text-[1.03rem]">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="max-w-[62ch]">
                  {p}
                </p>
              ))}
            </div>

            <h3 className="mt-8 mb-3 font-display text-lg font-bold text-ink">
              House Rules
            </h3>
            <ul className="space-y-2.5 text-sm text-muted sm:text-base">
              {about.rules.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                    aria-hidden="true"
                  />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl border border-line border-l-4 border-l-brand bg-white p-6 shadow-xs sm:p-7">
            <dl className="divide-y divide-line">
              {about.info.map((x) => (
                <div key={x.label} className="py-3 first:pt-0">
                  <dt className="text-xs font-medium tracking-wide text-muted uppercase">
                    {x.label}
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-ink">
                    {x.value}
                  </dd>
                </div>
              ))}
              <div className="pt-3">
                <dt className="text-xs font-medium tracking-wide text-muted uppercase">
                  WiFi
                </dt>
                <dd className="mt-1.5 space-y-1 text-base font-semibold text-ink">
                  <div>{villa.wifi.name}</div>
                  {villa.wifi.password && (
                    <div className="inline-block rounded-md bg-brand-soft px-2.5 py-0.5 font-mono text-sm font-semibold text-ink select-all">
                      {villa.wifi.password}
                    </div>
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <a
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand px-6 py-3 text-center text-base font-semibold text-white shadow-xs transition hover:bg-brand-dark active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                href={wa(
                  `Hello ${villa.manager}, I am staying at ${villa.name} and need assistance.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {villa.manager}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Recommendations Nearby */}
      <section
        id="nearby"
        className="scroll-mt-16 bg-brand-soft py-14 sm:py-20 md:py-24"
      >
        <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
          <h2 className="mb-6 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            {nearby.title}
          </h2>
          <NearbyMap tabs={nearby.tabs} places={nearby.places} />
        </div>
      </section>

      <footer className="border-t border-line bg-paper px-5 py-8 text-center text-sm text-muted">
        {villa.name} · Seminyak, Bali
      </footer>
    </main>
  );
}
