export type ListIcon = "sword" | "sun" | "check" | "gift";
export type TextColor = "yellow" | "green" | "white" | "red";

export type SiteConfig = {
  meta: { title: string; description: string };
  brand: { name: string; shortName: string };
  header: {
    onlineCount: number;
    nav: { label: string; href: string }[];
  };
  hero: { title: string; tagline: string };
  account: {
    title: string;
    loginAction: string;
    registerUrl: string;
    forgotPasswordUrl: string;
    loginLabel: string;
    registerLabel: string;
    forgotLabel: string;
  };
  quickLinks: { title: string; href: string; icon: string }[];
  download: {
    title: string;
    clients: { title: string; size: string; url: string }[];
  };
  support: {
    floating: { label: string; url: string; icon: string }[];
  };
  footer: { text: string };
  background: { image: string; overlay: boolean };
  layout: { maxWidth: number };
};

export type NewsConfig = {
  slides: { image: string; title: string; subtitle: string }[];
  tabs: string[];
  articles: {
    id: string;
    tag: string;
    tagStyle: "hot" | "event" | "update" | "guide" | "maintenance";
    category: string;
    title: string;
    date: string;
    url: string;
  }[];
  viewAllLabel: string;
  viewAllUrl: string;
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
  sidebarTitle: string;
  sidebarStats: { label: string; value: string; highlight?: TextColor }[];
  stats: { icon: ListIcon; text: string; color?: TextColor }[];
  features: { icon: ListIcon; text: string; color?: TextColor }[];
  policy: { icon: ListIcon; text: string; color?: TextColor }[];
  info: { icon: ListIcon; text: string; color?: TextColor }[];
  events: { icon: ListIcon; text: string; color?: TextColor }[];
  roadmap: { stt: number; time: string; info: string }[];
  ingameFeatures: { stt: number; feature: string; note: string }[];
};
