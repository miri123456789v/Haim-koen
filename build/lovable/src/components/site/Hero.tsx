import { CtaLink } from "@/components/site/CtaButton";
import { waLink } from "@/config/site";
import { useParallax } from "@/hooks/use-scroll-effects";

/**
 * גיבור: רשת נקודות + הילה זהובה ברקע (שתיהן בפרלקסה עדינה),
 * תוכן ממורכז ברוחב 900px שנכנס ב-fadeUp מדורג בטעינה.
 */
export function Hero() {
  const dotsRef = useParallax<HTMLDivElement>(0.05);
  const glowRef = useParallax<HTMLDivElement>(0.16);

  return (
    <section
      aria-labelledby="hero-title"
      className="gutter-x relative overflow-hidden pt-[var(--section-y)] pb-[clamp(84px,10.5vw,140px)]"
    >
      {/* רשת נקודות 34px — כמו במקור */}
      <div
        ref={dotsRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 inset-y-[-10%] opacity-60 [background-image:radial-gradient(circle_at_1px_1px,hsl(var(--cream)_/_0.08)_1px,transparent_0)] [background-size:34px_34px]"
      />

      {/* הילה זהובה בפינה העליונה */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[-120px] start-[-120px] size-[clamp(260px,42vw,420px)] rounded-full [background:radial-gradient(circle,hsl(var(--gold)_/_0.16),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[900px] text-center [&>*]:animate-fade-up">
        <div className="mb-7 inline-block rounded-full border border-cream/25 px-[18px] py-2 text-[15px] tracking-[0.5px] text-cream/80 [animation-delay:50ms]">
          אוטומציה לעסקים קטנים ובינוניים
        </div>

        <h1
          id="hero-title"
          className="m-0 mb-[26px] font-display text-[clamp(34px,5.6vw,66px)] font-bold leading-[1.15] [animation-delay:140ms]"
        >
          העסק שלכם רץ לבד,
          <br />
          בזמן שאתם עסוקים בלקוחות
        </h1>

        <p className="mx-auto mb-11 max-w-[620px] text-[clamp(17px,1.8vw,21px)] leading-[1.7] text-cream/80 [animation-delay:230ms]">
          בניית סוכני AI ומערכות CRM חכמות שחוסכות שעות עבודה, סוגרות יותר לידים ומטפלות
          בשגרה — כדי שתתמקדו בעסק.
        </p>

        <div className="flex flex-wrap justify-center gap-[18px] [animation-delay:320ms]">
          <CtaLink href="#contact" className="max-[479px]:w-full">
            קבלו הצעת מחיר
          </CtaLink>
          <CtaLink
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="max-[479px]:w-full"
          >
            דברו איתי בוואטסאפ
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
