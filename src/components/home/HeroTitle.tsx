import { siteConfig } from "@/lib/config";

export function HeroTitle() {
  const { hero } = siteConfig;

  return (
    <section className="portal-hero">
      <div className="portal-container">
        <h1 className="portal-hero-title">{hero.title}</h1>
        <p className="portal-hero-tagline">{hero.tagline}</p>
      </div>
    </section>
  );
}
