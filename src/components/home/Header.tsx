"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";

export function Header() {
  const pathname = usePathname();
  const { brand, header } = siteConfig;

  return (
    <header className="portal-header">
      <div className="portal-container portal-header-inner">
        <Link href="/" className="portal-brand">
          <span className="portal-brand-icon">{brand.shortName}</span>
          <span className="portal-brand-name">{brand.name}</span>
        </Link>

        <nav className="portal-nav">
          {header.nav.map((item) => {
            const isHome = item.href === "/";
            const active = isHome ? pathname === "/" : pathname.startsWith(item.href);
            const className = `portal-nav-link${active ? " is-active" : ""}`;

            if (isHome) {
              return (
                <Link key={item.label} href={item.href} className={className}>
                  {item.label}
                </Link>
              );
            }

            return (
              <a key={item.label} href={item.href} className={className}>
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="portal-online">
          <span className="portal-online-dot" />
          Online: {header.onlineCount}
        </div>
      </div>
    </header>
  );
}
