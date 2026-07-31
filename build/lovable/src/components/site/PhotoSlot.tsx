import { cn } from "@/lib/utils";

type PhotoSlotProps = {
  src?: string;
  alt: string;
  /** תווית המציין־מקום כשאין עדיין תמונה */
  placeholder: string;
  /** יחס הגובה־רוחב נשמר תמיד, בכל רוחב מסך */
  ratio?: string;
  maxWidth?: number;
  className?: string;
};

/**
 * משבצת תמונה ששומרת על יחס הגובה־רוחב המקורי (380×460).
 * כל עוד אין קובץ תמונה — מוצג מציין־מקום מקווקו באותן מידות בדיוק,
 * כך שהפריסה לא זזה כשמחליפים אותו בתמונה אמיתית.
 */
export function PhotoSlot({
  src,
  alt,
  placeholder,
  ratio = "380/460",
  maxWidth = 380,
  className,
}: PhotoSlotProps) {
  return (
    <div
      className={cn("w-full overflow-hidden rounded-lg", className)}
      style={{ aspectRatio: ratio, maxWidth: `${maxWidth}px` }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={maxWidth}
          className="size-full object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center rounded-lg border-[1.5px] border-dashed border-ink/20 bg-ink/5 p-4 text-center text-[15px] text-ink-soft/70">
          {placeholder}
        </div>
      )}
    </div>
  );
}
