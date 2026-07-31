import { Reveal } from "@/components/site/Reveal";
import { TRUST_ITEMS } from "@/config/site";

/** פס אמון: תווית + שלושה תחומים, נחשפים במדורג. */
export function TrustBar() {
  return (
    <section
      aria-label="תחומי התמחות"
      className="gutter-x border-y border-cream/10 bg-navy-raised py-[clamp(28px,3.2vw,40px)]"
    >
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-center gap-[clamp(20px,4.5vw,56px)] text-center">
        <Reveal className="text-[15px] tracking-[0.5px] text-cream/55">
          מתאים במיוחד לעסקי:
        </Reveal>

        <div className="flex flex-wrap justify-center gap-[clamp(20px,3.4vw,40px)]">
          {TRUST_ITEMS.map((item, i) => (
            <Reveal
              key={item}
              as="span"
              delay={80 * (i + 1)}
              className="font-display text-[clamp(17px,1.7vw,20px)] text-cream/85"
            >
              {item}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
