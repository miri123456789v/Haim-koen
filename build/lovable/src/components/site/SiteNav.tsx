import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CtaLink } from "@/components/site/CtaButton";
import { NAV_LINKS, SITE } from "@/config/site";
import { useScrolled } from "@/hooks/use-scroll-effects";
import { cn } from "@/lib/utils";

/* קו תחתון זהוב שנפתח מכיוון תחילת השורה (RTL: מימין) */
const linkStyles =
  "relative text-[17px] font-medium text-cream transition-colors duration-250 hover:text-gold " +
  "after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-[right] after:scale-x-0 " +
  "after:bg-gold after:transition-transform after:duration-300 after:ease-[var(--ease-out)] " +
  "hover:after:origin-[left] hover:after:scale-x-100";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();

  /* Esc סוגר את התפריט */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-cream/10 backdrop-blur-[10px] transition-[background-color,box-shadow] duration-300 ease-[var(--ease-out)]",
        scrolled ? "bg-navy/95 shadow-nav" : "bg-navy/90",
      )}
    >
      <div
        className={cn(
          "gutter-x flex items-center justify-between gap-4 transition-[padding] duration-300 ease-[var(--ease-out)]",
          scrolled ? "py-3.5" : "py-5",
        )}
      >
        <a
          href="#main"
          className="whitespace-nowrap font-display text-[clamp(17px,2vw,24px)] font-bold tracking-[0.5px] text-cream"
        >
          {SITE.name} <span className="text-gold">| {SITE.tagline}</span>
        </a>

        {/* ניווט דסקטופ */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="ניווט ראשי">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={linkStyles}>
              {link.label}
            </a>
          ))}
          <CtaLink href="#contact" size="sm">
            קבלו הצעת מחיר
          </CtaLink>
        </nav>

        {/* כפתור תפריט מובייל */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-cream/25 text-cream transition-colors duration-250 hover:border-gold hover:text-gold lg:hidden"
        >
          {open ? (
            <X className="size-[22px]" aria-hidden="true" />
          ) : (
            <Menu className="size-[22px]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* פאנל מובייל — נפתח בגובה, ללא קפיצת פריסה */}
      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden bg-navy transition-[max-height,border-color] duration-400 ease-[var(--ease-out)] lg:hidden",
          open ? "max-h-[340px] border-t border-cream/10" : "max-h-0 border-t border-transparent",
        )}
      >
        <nav
          className="gutter-x flex flex-col pb-[22px] pt-2"
          aria-label="ניווט מובייל"
          onClick={() => setOpen(false)}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b border-cream/10 py-3.5 text-[17px] font-medium text-cream transition-colors duration-250 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <CtaLink href="#contact" size="sm" className="mt-[18px] w-full">
            קבלו הצעת מחיר
          </CtaLink>
        </nav>
      </div>
    </header>
  );
}
