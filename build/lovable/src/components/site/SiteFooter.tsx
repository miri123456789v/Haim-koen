import { NAV_LINKS, SITE } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="gutter-x border-t border-cream/10 bg-navy-deep py-[clamp(32px,3.2vw,40px)]">
      <div className="mx-auto flex max-w-[1100px] flex-col flex-wrap items-center justify-between gap-4 text-center md:flex-row md:text-right">
        <div className="font-display text-lg">
          {SITE.name} | {SITE.tagline}
        </div>

        <nav className="flex flex-wrap justify-center gap-7" aria-label="ניווט תחתון">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] text-cream/60 transition-colors duration-250 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-sm text-cream/40">
          © {new Date().getFullYear()} כל הזכויות שמורות
        </div>
      </div>
    </footer>
  );
}
