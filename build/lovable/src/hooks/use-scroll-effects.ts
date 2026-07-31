import { useEffect, useRef, useState } from "react";

/** האם הגלילה עברה את הסף — משמש למצב ה"דביק" של הניווט. */
export function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        /* setState עם אותו ערך לא גורם רינדור נוסף */
        setScrolled(window.scrollY > threshold);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

/**
 * פרלקסה עדינה. כותבים ישירות ל-style של האלמנט (ולא דרך state)
 * כדי לא לגרום רינדור מחדש של React בכל פריים.
 */
export function useParallax<T extends HTMLElement>(speed: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        /* מפסיקים לחשב ברגע שהגיבור מחוץ למסך */
        if (y < window.innerHeight * 1.5) {
          el.style.transform = `translate3d(0, ${(y * speed).toFixed(2)}px, 0)`;
        }
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return ref;
}
