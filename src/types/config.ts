export type ListIcon = "sword" | "sun" | "check" | "gift";
export type TextColor = "yellow" | "green" | "white";

export type SiteConfig = {
  meta: { title: string; description: string };
  hero: {
    subtitle: string;
    title: string;
    tagline: string;
    schedule: { icon: string; text: string }[];
    stats: string[];
  };
  nav: { label: string; href: string }[];
  download: {
    title: string;
    description: string;
    clients: { title: string; description: string; size: string; url: string }[];
  };
  support: {
    title: string;
    description: string;
    links: { label: string; url: string }[];
  };
  footer: { text: string };
  background: {
    image: string;
    width: number;
    height: number;
    scale: number;
    position: string;
    offsetY: number;
    parallaxScroll: number;
    parallaxMouse: number;
    recommended: {
      width: number;
      height: number;
      minWidth: number;
      minHeight: number;
      aspectRatio: string;
      formats: string[];
      maxFileSizeMB: number;
      note: string;
    };
  };
  layout: { panelMaxWidth: number };
};

export type EventsConfig = {
  serverCluster: string;
  scheduleTitle: string;
  schedule: { label: string; time: string; icon: string }[];
  topOpen: {
    title: string;
    footnote: string;
    events: {
      title: string;
      period: string;
      prizes: { rank: string; reward: string }[];
    }[];
  };
  facebookEvent: {
    title: string;
    subtitle: string;
    rules: { label: string; text: string; highlight?: boolean }[];
    copyFile: string;
    copyButtonLabel: string;
    footnote: string;
  };
  promoEvent: {
    title: string;
    period: string;
    subtitle: string;
    milestones: { donate: string; total: string }[];
  };
};

export type ServerInfoConfig = {
  serverName: string;
  sectionTitle: string;
  stats: { icon: ListIcon; text: string; color?: TextColor }[];
  features: { icon: ListIcon; text: string; color?: TextColor }[];
  policy: { icon: ListIcon; text: string; color?: TextColor }[];
  info: { icon: ListIcon; text: string; color?: TextColor }[];
  events: { icon: ListIcon; text: string; color?: TextColor }[];
  roadmap: { stt: number; time: string; info: string }[];
  ingameFeatures: { stt: number; feature: string; note: string }[];
};
