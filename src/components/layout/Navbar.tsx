import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navLinks, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { cn } from "../../lib/cn";

const ids = navLinks.map((l) => l.href.slice(1));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="glass border-x-0 border-t-0">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="font-display text-lg font-semibold tracking-tight" aria-label={`${profile.name}, back to top`}>
            {profile.name}
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href.slice(1) ? "true" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm transition",
                    active === l.href.slice(1) ? "bg-ink-800 text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="rounded-lg p-2 text-fg-muted hover:text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <ul id="mobile-menu" className="border-t border-line px-5 py-3 lg:hidden">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-fg-muted hover:bg-ink-800 hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
