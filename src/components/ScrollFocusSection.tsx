type ScrollFocusSectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

export function ScrollFocusSection({
  id,
  children,
  className = "",
}: ScrollFocusSectionProps) {
  return (
    <section id={id} className={`mu-section-wrap ${className}`}>
      <div className="mu-section-scroll-target">{children}</div>
    </section>
  );
}
