import { ScrollFocusSection } from "./ScrollFocusSection";

type SectionPanelProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "blue" | "promo";
};

export function SectionPanel({
  id,
  children,
  className = "",
  variant = "default",
}: SectionPanelProps) {
  return (
    <ScrollFocusSection id={id}>
      <div className={`mu-section-panel mu-section-panel-${variant} ${className}`}>
        {children}
      </div>
    </ScrollFocusSection>
  );
}
