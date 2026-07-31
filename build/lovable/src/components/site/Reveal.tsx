import type { CSSProperties, ReactNode } from "react";

import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

/** כיוון הכניסה. ב-RTL: "start" נכנס מימין, "end" משמאל. */
type RevealFrom = "up" | "start" | "end" | "scale";

const FROM_CLASS: Record<RevealFrom, string> = {
  up: "",
  start: "reveal-start",
  end: "reveal-end",
  scale: "reveal-scale",
};

type RevealProps = {
  children: ReactNode;
  /** השהיה במילישניות — משמשת ל-stagger בין פריטים */
  delay?: number;
  from?: RevealFrom;
  className?: string;
  /** אלמנט הבסיס — כדי לא להוסיף div עוטף מיותר */
  as?: "div" | "section" | "article" | "span" | "li" | "p";
  id?: string;
};

/**
 * עוטף אלמנט ומחשף אותו כשהוא נכנס לתצוגה.
 * הקומפוננטה *היא* האלמנט עצמו (לא מוסיפה עטיפה) — כך שאפשר
 * להשתמש בה ישירות כילדה של grid בלי לשבור את הפריסה.
 */
export function Reveal({
  children,
  delay = 0,
  from = "up",
  className,
  as: Tag = "div",
  id,
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  /* כל התגים הנתמכים מקבלים ref של HTMLElement — מצמצמים ל-div עבור טיפוסי JSX */
  const Comp = Tag as "div";

  return (
    <Comp
      id={id}
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={cn("reveal", FROM_CLASS[from], visible && "is-visible", className)}
    >
      {children}
    </Comp>
  );
}
