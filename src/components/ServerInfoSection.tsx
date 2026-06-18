import { serverInfoConfig } from "@/lib/config";
import type { ServerInfoConfig } from "@/types/config";
import { SectionPanel } from "./SectionPanel";

type ListItem = ServerInfoConfig["stats"][number];

function ListIcon({ type }: { type: ListItem["icon"] }) {
  const icons = { sword: "⚔", sun: "☀", check: "✓", gift: "🎁" };
  return <span className="server-info-icon">{icons[type]}</span>;
}

function InfoList({ items }: { items: ListItem[] }) {
  return (
    <ul className="server-info-list">
      {items.map((item, i) => (
        <li key={i} className={`server-info-text-${item.color ?? "yellow"}`}>
          <ListIcon type={item.icon} />
          {item.text}
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="server-info-heading">
      <span className="server-info-heading-icon">⚔</span>
      {children}
    </h3>
  );
}

function Divider() {
  return <hr className="server-info-divider" />;
}

export function ServerInfoSection() {
  const cfg = serverInfoConfig;

  return (
    <SectionPanel id="server-info">
      <h2 className="mu-panel-title mb-6 text-2xl font-bold">{cfg.sectionTitle}</h2>

      <div className="server-info-grid">
        <div className="server-info-col">
          <SectionTitle>Máy Chủ {cfg.serverName}</SectionTitle>
          <InfoList items={cfg.stats} />
          <Divider />
          <InfoList items={cfg.features} />
          <Divider />
          <InfoList items={cfg.policy} />

          <SectionTitle>Thông tin server</SectionTitle>
          <InfoList items={cfg.info} />
          <Divider />
          <InfoList items={cfg.events} />
        </div>

        <div className="server-info-col">
          <SectionTitle>Hướng Phát Triển {cfg.serverName}!</SectionTitle>
          <div className="server-info-table-wrap">
            <table className="server-info-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Thời Gian</th>
                  <th>Thông Tin</th>
                </tr>
              </thead>
              <tbody>
                {cfg.roadmap.map((row) => (
                  <tr key={row.stt}>
                    <td>{row.stt}</td>
                    <td>{row.time}</td>
                    <td className="server-info-text-yellow">{row.info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <SectionTitle>Các Tính Năng Ingame!</SectionTitle>
          <div className="server-info-table-wrap">
            <table className="server-info-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Tính Năng</th>
                  <th>Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                {cfg.ingameFeatures.map((row) => (
                  <tr key={row.stt}>
                    <td>{row.stt}</td>
                    <td className="server-info-text-yellow">{row.feature}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SectionPanel>
  );
}
