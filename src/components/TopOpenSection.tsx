import { eventsConfig, interpolate } from "@/lib/config";
import { SectionPanel } from "./SectionPanel";

const MEDALS: Record<string, string> = {
  "TOP 1": "🥇",
  "TOP 2": "🥈",
  "TOP 3": "🥉",
};

export function TopOpenSection() {
  const { topOpen, serverCluster } = eventsConfig;
  const title = interpolate(topOpen.title, { server: serverCluster });

  return (
    <SectionPanel id="top-open">
      <h2 className="event-title mb-8 text-center">{title}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {topOpen.events.map((event) => (
          <div key={event.title} className="event-card">
            <h3 className="event-card-title">◆ {event.title} ◆</h3>
            <p className="event-period">⏰ {event.period}</p>
            <hr className="event-card-divider" />
            <ul className="event-prize-list">
              {event.prizes.map((p) => (
                <li key={p.rank}>
                  <span className="event-prize-rank">
                    {MEDALS[p.rank] ?? "🏅"} {p.rank}
                  </span>
                  <span>{p.reward}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="event-footnote mt-6 text-right">{topOpen.footnote}</p>
    </SectionPanel>
  );
}
