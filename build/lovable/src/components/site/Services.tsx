import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SERVICES } from "@/config/site";

/**
 * שני כרטיסים לבנים על רקע קרם.
 * דסקטופ: שתי עמודות · מובייל: עמודה אחת.
 * ה-hover מרים את הכרטיס ומעמיק את הצל.
 */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="on-cream gutter-x section-y bg-cream text-ink"
    >
      <div className="mx-auto max-w-[1100px]">
        <SectionHeading
          eyebrow="השירותים"
          title="שני מנועים שמריצים את העסק שלכם"
          tone="cream"
          size="lg"
          id="services-title"
          className="mb-[clamp(44px,5.4vw,72px)]"
        />

        <div className="grid grid-cols-1 gap-[clamp(24px,3vw,40px)] md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service.num}
              as="article"
              delay={i * 130}
              className="rounded-md border border-ink/10 bg-card px-[clamp(24px,3vw,40px)] py-[clamp(30px,3.6vw,48px)] shadow-card transition-[transform,box-shadow,border-color] duration-400 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:border-gold-dark/30 hover:shadow-card-hover"
            >
              <div className="mb-[18px] font-display text-[clamp(34px,3.3vw,40px)] leading-none text-gold-dark">
                {service.num}
              </div>

              <h3 className="m-0 mb-4 font-display text-[clamp(23px,2.3vw,28px)] font-bold">
                {service.title}
              </h3>

              <p className="m-0 mb-6 text-[17px] leading-[1.75] text-ink-soft">
                {service.text}
              </p>

              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2.5 text-base text-ink-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full bg-gold-dark"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
