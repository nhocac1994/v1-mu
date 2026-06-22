import site from "../../config/site.json";
import news from "../../config/news.json";
import events from "../../config/events.json";
import serverInfo from "../../config/server-info.json";
import type {
  EventsConfig,
  NewsConfig,
  ServerInfoConfig,
  SiteConfig,
} from "@/types/config";

export const siteConfig = site as SiteConfig;
export const newsConfig = news as NewsConfig;
export const eventsConfig = events as EventsConfig;
export const serverInfoConfig = serverInfo as ServerInfoConfig;

export function interpolate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`);
}
