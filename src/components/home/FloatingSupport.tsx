import { siteConfig } from "@/lib/config";

const ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  zalo: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 5.58 2 10c0 2.54 1.19 4.81 3.05 6.27L4 22l5.74-1.5C10.45 20.82 11.2 21 12 21c5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
    </svg>
  ),
};

export function FloatingSupport() {
  const { floating } = siteConfig.support;

  return (
    <div className="portal-floating">
      {floating.map((item) => (
        <a
          key={item.label}
          href={item.url}
          className="portal-floating-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          {ICONS[item.icon]}
          {item.label}
        </a>
      ))}
    </div>
  );
}
