import { Suspense } from "react";
import { siteConfig } from "@/lib/config";
import { FloatingSupport } from "./FloatingSupport";
import { Header } from "./Header";
import { HeroTitle } from "./HeroTitle";
import { LoginPanel } from "./LoginPanel";
import { NewsPanel } from "./NewsPanel";
import { QuickLinks } from "./QuickLinks";
import { ServerSidebar } from "./ServerSidebar";

export function HomeLayout() {
  const { footer, background } = siteConfig;

  return (
    <div className="portal-page">
      {background.image && (
        <div
          className="portal-bg-image"
          style={{ backgroundImage: `url('${background.image}')` }}
        />
      )}
      {background.overlay && <div className="portal-bg-overlay" />}

      <Suspense fallback={<div className="portal-header" style={{ height: 56 }} />}>
        <Header />
      </Suspense>
      <HeroTitle />

      <div className="portal-container portal-main-grid">
        <ServerSidebar />
        <NewsPanel />
        <LoginPanel />
      </div>

      <QuickLinks />

      <footer className="portal-footer">
        <div className="portal-container">{footer.text}</div>
      </footer>

      <FloatingSupport />
    </div>
  );
}
