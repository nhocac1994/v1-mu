import { serverInfoConfig } from "@/lib/config";

export function ServerSidebar() {
  const { sidebarTitle, sidebarStats } = serverInfoConfig;

  return (
    <aside className="portal-card portal-sidebar" id="server-info">
      <h2 className="portal-card-title">{sidebarTitle}</h2>
      <ul className="portal-stat-list">
        {sidebarStats.map((row) => (
          <li key={row.label} className="portal-stat-row">
            <span className="portal-stat-label">{row.label}</span>
            <span
              className={`portal-stat-value${
                row.highlight ? ` is-${row.highlight}` : ""
              }`}
            >
              {row.value}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
