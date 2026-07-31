import { Reveal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  /** רקע הסקשן — קובע את גוון האקסנט של ה-eyebrow */
  tone?: "dark" | "cream";
  /** גודל הכותרת: 46px בשירותים, 42px בשאר */
  size?: "lg" | "md";
  id?: string;
  className?: string;
};

/**
 * כותרת סקשן: eyebrow קטן באותיות מודגשות + h2 בפונט התצוגה.
 * חוזרת בארבעה סקשנים — לכן קומפוננטה אחת.
 */
export function SectionHeading({
  eyebrow,
  title,
  tone = "dark",
  size = "md",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("text-center", className)}>
      <Reveal
        className={cn(
          "mb-3.5 text-[15px] font-bold tracking-[1px]",
          tone === "dark" ? "text-gold" : "text-gold-dark",
        )}
      >
        {eyebrow}
      </Reveal>

      <Reveal delay={90}>
        <h2
          id={id}
          className={cn(
            "m-0 font-display font-bold",
            size === "lg"
              ? "text-[clamp(28px,3.8vw,46px)]"
              : "text-[clamp(26px,3.5vw,42px)]",
          )}
        >
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
