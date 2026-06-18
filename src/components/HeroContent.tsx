import { siteConfig } from "@/lib/config";
import { EventsSection } from "./EventsSection";
import { SectionPanel } from "./SectionPanel";
import { ServerInfoSection } from "./ServerInfoSection";
import { TopOpenSection } from "./TopOpenSection";

export function HeroContent() {
  const { hero, nav, download, support, footer } = siteConfig;

  const simpleBtn =
    "rounded-full border border-amber-500/20 bg-white/10 px-5 py-2 text-sm text-amber-100/70 backdrop-blur-sm transition-colors hover:bg-white/15";

  return (
    <>
      <section className="scroll-loupe-hero relative flex min-h-screen flex-col items-center justify-end px-4 pb-24 pt-20 text-center">
        <p className="mu-subtitle mb-3 text-sm font-medium tracking-[0.3em] uppercase">
          {hero.subtitle}
        </p>
        <h1 className="mu-title max-w-3xl text-5xl font-bold md:text-7xl">
          {hero.title}
        </h1>
        <p className="mt-4 max-w-lg text-base text-amber-100/70 md:text-lg">
          {hero.tagline}
        </p>

        <div className="mt-5 flex flex-col gap-1.5 text-sm">
          {hero.schedule.map((item) => (
            <p key={item.text} className="event-schedule-time">
              {item.icon} {item.text}
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {nav.map((link) => (
            <a key={link.href} href={link.href} className={simpleBtn}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-6 text-xs text-amber-200/40">
          {hero.stats.map((stat, i) => (
            <span key={stat}>
              {i > 0 && "•"}
              {i > 0 ? ` ${stat}` : stat}
            </span>
          ))}
        </div>
      </section>

      <TopOpenSection />

      <SectionPanel id="download">
        <h2 className="mu-panel-title mb-2 text-2xl font-bold">{download.title}</h2>
        <p className="mb-8 text-amber-100/50">{download.description}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {download.clients.map((item) => (
            <div key={item.title} className="mu-card p-5">
              <h3 className="font-bold text-amber-300">{item.title}</h3>
              <p className="mt-1 text-sm text-amber-100/40">{item.description}</p>
              <p className="mt-2 text-xs text-amber-200/30">{item.size}</p>
              <a href={item.url} className={`${simpleBtn} mt-4 inline-block`}>
                Tải xuống
              </a>
            </div>
          ))}
        </div>
      </SectionPanel>

      <EventsSection />

      <ServerInfoSection />

      <SectionPanel id="support">
        <div className="text-center">
          <h2 className="mu-panel-title mb-2 text-2xl font-bold">{support.title}</h2>
          <p className="mb-8 text-amber-100/50">{support.description}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {support.links.map((link) => (
              <a key={link.label} href={link.url} className={simpleBtn}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </SectionPanel>

      <footer className="border-t border-amber-900/30 py-6 text-center text-xs text-amber-200/30">
        {footer.text}
      </footer>
    </>
  );
}
