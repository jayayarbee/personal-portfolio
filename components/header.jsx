"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "../content/portfolio";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(null);

  function toggleTheme() {
    const current = document.documentElement.dataset.theme ??
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch {}
    setTheme(next);
  }

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link prefetch={false} className="wordmark" href="/" onClick={() => setOpen(false)} aria-label="Jihan Bangara home">jihan<span>.</span></Link>
        <nav id="primary-navigation" className={open ? "navigation open" : "navigation"} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <Link prefetch={false} key={href} href={href} aria-current={pathname?.replace(/\/$/, "") === href.replace(/\/$/, "") ? "page" : undefined}
              onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button theme" onClick={toggleTheme} aria-label="Toggle color theme" aria-pressed={theme ? theme === "dark" : undefined}>
            <Moon className="moon" size={18} /><Sun className="sun" size={18} />
          </button>
          <button type="button" className="icon-button menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

