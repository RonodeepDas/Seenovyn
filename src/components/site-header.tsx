"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand } from "@/lib/brand";
import { Icon } from "./icon";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner page-shell">
        <Link className="brand-lockup" href="/" aria-label={`${brand.name} home`} onClick={() => setMenuOpen(false)}>
          <Image
            src={brand.logo}
            alt={`${brand.name} — ${brand.tagline}`}
            width={405}
            height={180}
            priority
            className="brand-logo"
          />
        </Link>

        <nav className={`primary-nav${menuOpen ? " primary-nav--open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="mobile-nav-cta" href="/start-project" onClick={() => setMenuOpen(false)}>
            Start a project <Icon name="arrow" size={17} />
          </Link>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Link className="button button--small button--primary header-cta" href="/start-project">
            Start a project <Icon name="arrow" size={16} />
          </Link>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}