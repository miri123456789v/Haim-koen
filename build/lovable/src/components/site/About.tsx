import { PhotoSlot } from "@/components/site/PhotoSlot";
import { Reveal } from "@/components/site/Reveal";

/**
 * אודות: תמונה 380×460 + טקסט.
 * דסקטופ (מ-1024px): שתי עמודות 380px / 1fr, כמו במקור.
 * מתחת לכך: עמודה אחת, התמונה ממורכזת ושומרת על היחס.
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="on-cream gutter-x section-y bg-cream text-ink"
    >
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center justify-items-center gap-[clamp(32px,4.4vw,64px)] lg:grid-cols-[380px_1fr] lg:justify-items-stretch">
        <Reveal from="start" className="w-full max-w-[380px]">
          <PhotoSlot alt="חיים כהן" placeholder="תמונה של חיים כהן" />
        </Reveal>

        <Reveal from="end" delay={120}>
          <div className="mb-3.5 text-[15px] font-bold tracking-[1px] text-gold-dark">
            אודות
          </div>

          <h2
            id="about-title"
            className="m-0 mb-6 font-display text-[clamp(26px,3.5vw,42px)] font-bold"
          >
            חיים כהן
          </h2>

          <p className="m-0 text-[clamp(16.5px,1.5vw,18px)] leading-[1.8] text-ink-soft">
            חיים עוזר לעסקים קטנים ובינוניים להפסיק לבזבז שעות על משימות שחוזרות על
            עצמן. עם התמחות בבניית סוכני AI ומערכות CRM, הוא מלווה סוכנויות ביטוח, משרדי
            עורכי דין ורואי חשבון בבניית תהליכים שעובדים לבד — כך שהעסק צומח בלי לגדל את
            העומס.
          </p>

          <p className="m-0 mt-5 text-[clamp(16.5px,1.5vw,18px)] leading-[1.8] text-ink-soft">
            הגישה: פשטות, שקיפות ותוצאה מדידה — כל פתרון נבנה סביב התהליך האמיתי של
            העסק, לא תבנית גנרית.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
