import { useEffect, useRef, useState } from "react";

/**
 * חשיפה בגלילה.
 * כל האלמנטים חולקים IntersectionObserver יחיד (במקום אחד לכל אלמנט),
 * ומפסיקים להיצפות ברגע שנחשפו — כדי לא לשלם על גלילה מיותרת.
 */

type Reveal = () => void;

let sharedObserver: IntersectionObserver | null = null;
const callbacks = new Map<Element, Reveal>();

function getObserver() {
  if (sharedObserver) return sharedObserver;

  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callbacks.get(entry.target)?.();
        callbacks.delete(entry.target);
        sharedObserver?.unobserve(entry.target);
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );

  return sharedObserver;
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* ללא IO (או כשהמשתמש ביקש פחות תנועה) — מציגים מיד */
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = getObserver();
    callbacks.set(el, () => setVisible(true));
    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return { ref, visible };
}
