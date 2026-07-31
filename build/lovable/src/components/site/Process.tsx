import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { STEPS } from "@/config/site";

/** שלושה שלבים על רקע כהה — שלוש עמודות מ-768px ומעלה. */
export function Process() {
  return (
    <section
      aria-labelledby="process-title"
      className="gutter-x section-y-sm bg-navy"
    >
      <div className="mx-auto max-w-[1000px]">
        <SectionHeading
          eyebrow="איך זה עובד"
          title="שלושה שלבים, בלי כאב ראש"
          id="process-title"
          className="mb-[clamp(40px,4.8vw,64px)]"
        />

        <div className="grid grid-cols-1 gap-[clamp(28px,3vw,32px)] md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} as="article" delay={i * 120}>
              <div className="mb-3.5 font-display text-[clamp(30px,2.9vw,34px)] leading-none text-gold">
                {step.num}
              </div>
              <h3 className="m-0 mb-2.5 text-[clamp(19px,1.8vw,21px)] font-bold">
                {step.title}
              </h3>
              <p className="m-0 text-base leading-[1.7] text-cream/75">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
