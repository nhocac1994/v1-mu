type TechBadgeProps = {
  name: string;
  icon: React.ReactNode;
  color: string;
  description: string;
};

export function TechBadge({ name, icon, color, description }: TechBadgeProps) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm"
      style={{ borderColor: `${color}33` }}
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
        style={{ background: `${color}22`, color }}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-white">{name}</p>
        <p className="text-xs text-white/50">{description}</p>
      </div>
    </div>
  );
}

function GeminiIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
      <path
        d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"
        opacity="0.8"
      />
    </svg>
  );
}

function ImagenIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  );
}

function PromptIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 9h8M8 13h6M4 4h16v16H4z" strokeLinecap="round" />
    </svg>
  );
}

export const TECH_STACK = [
  {
    name: "Google Gemini",
    description: "Mô hình sinh ảnh AI",
    color: "#4285F4",
    icon: <GeminiIcon />,
  },
  {
    name: "Imagen 3",
    description: "Engine tạo hình ảnh",
    color: "#34A853",
    icon: <ImagenIcon />,
  },
  {
    name: "Prompt Craft",
    description: "Mô tả & style anime",
    color: "#A855F7",
    icon: <PromptIcon />,
  },
];
