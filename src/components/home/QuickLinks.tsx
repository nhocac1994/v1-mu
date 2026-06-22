import { siteConfig } from "@/lib/config";

const ICONS: Record<string, React.ReactNode> = {
  server: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 1h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm0 9h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zm2-7v2h2V3H6zm0 9v2h2v-2H6z" />
    </svg>
  ),
  rules: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zM8 13h8v2H8v-2zm0 4h5v2H8v-2z" />
    </svg>
  ),
  guide: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2H6a2 2 0 0 0-2 2v16l8-4 8 4V4a2 2 0 0 0-2-2z" />
    </svg>
  ),
  download: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
    </svg>
  ),
};

export function QuickLinks() {
  const { quickLinks } = siteConfig;

  return (
    <section className="portal-quick-links">
      <div className="portal-container portal-quick-grid">
        {quickLinks.map((link) => (
          <a key={link.title} href={link.href} className="portal-quick-card">
            <span className="portal-quick-icon">{ICONS[link.icon]}</span>
            <span className="portal-quick-label">{link.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
