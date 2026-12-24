"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "@/data/siteData";
import BrandLogo from "./BrandLogo";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="header">
      <div className="nav shell">
        <BrandLogo />
        <button
          id="menu"
          type="button"
          className="menu"
          aria-expanded={menuOpen}
          aria-label={siteData.accessibility.openNavAriaLabel}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </button>
        <nav id="nav" className={menuOpen ? "open" : undefined}>
          {siteData.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "active" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="btn navcta" href={siteData.navCta.href}>
          {siteData.navCta.label}
        </Link>
      </div>
    </header>
  );
}
