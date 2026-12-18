"use client";
import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { portfolio as p } from "@/data/portfolio";
import { useTheme } from "@/lib/useTheme";

const links = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "glass border-b border-line" : ""}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" aria-label={`${p.person.name} – home`} className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface font-bold">
          <span className="gradient-text">{p.person.initials}</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted hover:text-fg">
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href={p.site.resumePath} download className="btn btn-primary hidden !py-2 sm:inline-flex"><Download size={16} />Download resume</a>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu" className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface lg:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-line px-5 pb-6 pt-3 lg:hidden">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="block rounded-lg px-3 py-3 text-lg text-muted hover:bg-surface hover:text-fg">{l}</a></li>
            ))}
          </ul>
          <a href={p.site.resumePath} download className="btn btn-primary mt-4 w-full justify-center"><Download size={16} />Download resume</a>
        </div>
      )}
    </header>
  );
}
