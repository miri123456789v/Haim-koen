import { cva, type VariantProps } from "class-variance-authority";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * הכפתורים של האתר.
 * המידות הועתקו אחד לאחד מהעיצוב המקורי: רדיוס 4px,
 * lg = 18px/40px · sm = 12px/26px, משקל 700.
 * ה-hover מהמקור (opacity .88) הורחב בהרמה עדינה + צל.
 */
export const ctaStyles = cva(
  "inline-flex items-center justify-center gap-2.5 rounded-sm font-bold transition-[transform,opacity,box-shadow,border-color,color] duration-250 ease-[var(--ease-out)] border",
  {
    variants: {
      variant: {
        gold: "bg-gold text-navy border-gold hover:opacity-[0.88] hover:-translate-y-0.5 hover:shadow-gold active:translate-y-0 active:opacity-95 active:shadow-none",
        outline:
          "bg-transparent text-cream border-cream/30 hover:border-gold hover:text-gold hover:-translate-y-0.5 active:translate-y-0",
      },
      size: {
        sm: "px-[26px] py-3 text-base",
        lg: "px-10 py-[18px] text-lg",
        block: "w-full py-[18px] text-lg",
      },
    },
    defaultVariants: { variant: "gold", size: "lg" },
  },
);

type Variants = VariantProps<typeof ctaStyles>;

type CtaLinkProps = Variants & AnchorHTMLAttributes<HTMLAnchorElement>;

export function CtaLink({ variant, size, className, ...props }: CtaLinkProps) {
  return <a className={cn(ctaStyles({ variant, size }), className)} {...props} />;
}

type CtaButtonProps = Variants & ButtonHTMLAttributes<HTMLButtonElement>;

export function CtaButton({ variant, size, className, ...props }: CtaButtonProps) {
  return <button className={cn(ctaStyles({ variant, size }), className)} {...props} />;
}
