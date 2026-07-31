import { useState, type FormEvent } from "react";

import { CtaButton } from "@/components/site/CtaButton";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { waLink } from "@/config/site";

const FIELDS = [
  { name: "name", label: "שם מלא", type: "text", autoComplete: "name", required: true },
  {
    name: "contact",
    label: "טלפון או אימייל",
    type: "text",
    autoComplete: "tel",
    required: true,
  },
] as const;

const fieldStyles =
  "w-full rounded-sm border border-cream/20 bg-navy-raised px-[18px] py-4 text-base text-cream " +
  "transition-[border-color,box-shadow] duration-250 placeholder:text-cream/45 " +
  "focus:border-gold focus:outline-none focus:shadow-[0_0_0_3px_hsl(var(--gold)_/_0.2)]";

/**
 * טופס יצירת קשר. אחרי שליחה מוחלף בהודעת תודה — בדיוק כמו במקור.
 * אין כאן שליחה לשרת: חברו כאן webhook / Supabase / Resend לפי הצורך.
 */
export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="gutter-x section-y bg-navy"
    >
      <div className="mx-auto max-w-[720px] text-center">
        <SectionHeading
          eyebrow="צור קשר"
          title="מוכנים לחסוך שעות עבודה בשבוע?"
          id="contact-title"
          className="mb-[18px]"
        />

        <Reveal
          as="p"
          delay={160}
          className="mb-12 text-[clamp(16.5px,1.5vw,18px)] leading-[1.7] text-cream/75"
        >
          השאירו פרטים לקבלת הצעת מחיר, או דברו איתי ישירות בוואטסאפ.
        </Reveal>

        {submitted ? (
          <div
            role="status"
            className="animate-fade-up rounded-md border border-gold/40 bg-gold/10 p-8 text-lg"
          >
            תודה! הפנייה התקבלה, אחזור אליכם בהקדם.
          </div>
        ) : (
          <Reveal from="scale" delay={220}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-right">
              {FIELDS.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="sr-only">
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.label}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    className={fieldStyles}
                  />
                </div>
              ))}

              <div>
                <label htmlFor="message" className="sr-only">
                  קצת על העסק שלכם
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="קצת על העסק שלכם"
                  className={`${fieldStyles} min-h-[120px] resize-y`}
                />
              </div>

              <CtaButton type="submit" size="block" className="mt-2">
                קבלו הצעת מחיר
              </CtaButton>
            </form>
          </Reveal>
        )}

        <Reveal delay={300} className="mt-7">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-cream/75 underline transition-colors duration-250 hover:text-gold"
          >
            או דברו איתי ישירות בוואטסאפ
          </a>
        </Reveal>
      </div>
    </section>
  );
}
