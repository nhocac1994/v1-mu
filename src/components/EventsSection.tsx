import { eventsConfig } from "@/lib/config";
import { getFacebookCopy } from "@/lib/content.server";
import { CopyButton } from "./CopyButton";
import { SectionPanel } from "./SectionPanel";

export function EventsSection() {
  const { scheduleTitle, schedule, facebookEvent, promoEvent } = eventsConfig;
  const facebookCopy = getFacebookCopy();

  return (
    <div id="events" className="relative space-y-0">
      <SectionPanel>
        <h2 className="event-title mb-6 text-center">{scheduleTitle}</h2>
        <div className="flex flex-col gap-3">
          {schedule.map((item) => (
            <div key={item.label} className="event-schedule-row">
              <span className="event-schedule-icon">{item.icon}</span>
              <span className="event-schedule-label">{item.label}:</span>
              <span className="event-schedule-time">{item.time}</span>
            </div>
          ))}
        </div>
      </SectionPanel>

      <SectionPanel variant="blue">
        <h2 className="event-title mb-2 text-center">{facebookEvent.title}</h2>
        <p className="event-subtitle mb-6 text-center">{facebookEvent.subtitle}</p>
        <ul className="event-check-list mb-5">
          {facebookEvent.rules.map((rule) => (
            <li key={rule.label}>
              <strong>{rule.label}:</strong>{" "}
              {rule.highlight ? (
                <span className="text-amber-300">{rule.text}</span>
              ) : (
                rule.text
              )}
            </li>
          ))}
        </ul>
        <div className="event-copy-box">
          <p className="mb-2 text-xs text-amber-200/50">Nội dung gợi ý:</p>
          <pre className="event-copy-text">{facebookCopy}</pre>
        </div>
        <div className="mt-5 text-center">
          <CopyButton text={facebookCopy} label={facebookEvent.copyButtonLabel} />
        </div>
        <p className="event-footnote mt-4 text-center">{facebookEvent.footnote}</p>
      </SectionPanel>

      <SectionPanel variant="promo">
        <h2 className="event-title mb-4 text-center">{promoEvent.title}</h2>
        <p className="event-period-badge mx-auto mb-6 w-fit">{promoEvent.period}</p>
        <p className="event-promo-sub mx-auto mb-6 max-w-md text-center">
          {promoEvent.subtitle}
        </p>
        <ul className="event-milestone-list mx-auto max-w-md">
          {promoEvent.milestones.map((m) => (
            <li key={m.donate}>
              ⚡ Ủng Hộ {m.donate} → Nhận Mốc tổng nhận {m.total}
            </li>
          ))}
        </ul>
      </SectionPanel>
    </div>
  );
}
