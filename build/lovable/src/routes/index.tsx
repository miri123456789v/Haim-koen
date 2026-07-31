import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Process } from "@/components/site/Process";
import { Services } from "@/components/site/Services";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { TrustBar } from "@/components/site/TrustBar";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { SITE } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE.title },
      { name: "description", content: SITE.description },
      { property: "og:title", content: SITE.title },
      { property: "og:description", content: SITE.description },
      { property: "og:image", content: SITE.ogImage },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "he_IL" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE.title },
      { name: "twitter:description", content: SITE.description },
      { name: "theme-color", content: "#0d1830" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-navy">
      {/* קישור דילוג — נגלה רק בפוקוס מקלדת */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:end-0 focus:top-0 focus:z-[100] focus:rounded-bl-lg focus:bg-gold focus:px-5 focus:py-3 focus:font-bold focus:text-navy"
      >
        דילוג לתוכן המרכזי
      </a>

      <SiteNav />

      <main id="main">
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>

      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
