# אינטגרציה ל-Lovable — חיים כהן | אוטומציה עסקית

הקומפוננטות מוכנות ובנויות לפי המוסכמות של הפרויקטים הקיימים ב-workspace
(TanStack Start + Tailwind v4 `@theme inline` + shadcn/ui + alias `@/`).
מה שנשאר לסוכן הוא **חיבור**, לא בנייה מחדש.

## קבצים

| קובץ | תפקיד |
|---|---|
| `src/styles.css` | טוקני העיצוב (HSL גולמי), keyframes, מחלקות `reveal`, `gutter-x`, `section-y` |
| `src/config/site.ts` | כל התוכן, הקישורים ומחרוזות ה-SEO |
| `src/hooks/use-reveal.ts` | חשיפה בגלילה — IntersectionObserver משותף אחד |
| `src/hooks/use-scroll-effects.ts` | `useScrolled` לניווט הדביק, `useParallax` לרקעי הגיבור |
| `src/components/site/Reveal.tsx` | עוטף חשיפה עם `delay` ל-stagger |
| `src/components/site/CtaButton.tsx` | `CtaLink` / `CtaButton` — וריאנטים `gold` \| `outline` |
| `src/components/site/SectionHeading.tsx` | eyebrow + h2, חוזר בארבעה סקשנים |
| `src/components/site/PhotoSlot.tsx` | משבצת תמונה ששומרת יחס 380×460 |
| `src/components/site/SiteNav.tsx` | ניווט דביק + תפריט המבורגר |
| `src/components/site/Hero.tsx` | גיבור עם רשת נקודות והילה בפרלקסה |
| `src/components/site/TrustBar.tsx` | פס אמון |
| `src/components/site/Services.tsx` | שני כרטיסי שירות |
| `src/components/site/Process.tsx` | שלושה שלבים |
| `src/components/site/About.tsx` | אודות |
| `src/components/site/Contact.tsx` | טופס + מצב תודה |
| `src/components/site/SiteFooter.tsx` | פוטר |
| `src/components/site/WhatsAppFab.tsx` | כפתור וואטסאפ צף |
| `src/routes/index.tsx` | העמוד + מטא לראש הדף |

## מה צריך לשנות ב-`src/routes/__root.tsx`

1. `<html lang="he" dir="rtl">` ב-`RootShell`.
2. להוסיף ל-`links` את הפונטים:

```ts
{ rel: "preconnect", href: "https://fonts.googleapis.com" },
{ rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
{
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Assistant:wght@400;500;600;700;800&family=Frank+Ruhl+Libre:wght@400;500;700;900&display=swap",
},
```

3. לעדכן את ה-`meta` של השורש לכותרת ולתיאור מתוך `SITE`.

## מה עוד פתוח

- **תמונת חיים כהן** — `PhotoSlot` מציג מציין־מקום מקווקו במידות המדויקות.
  להחלפה: לשים קובץ ב-`public/chaim-cohen.jpg` ולהעביר `src="/chaim-cohen.jpg"`
  ב-`About.tsx`. הפריסה לא תזוז.
- **תמונת OG** — `public/og-image.jpg`, ואז `SITE.ogImage`.
- **מספר וואטסאפ** — כרגע `972500000000` ב-`src/config/site.ts`.
- **שליחת הטופס** — כרגע רק מצב מקומי (כמו במקור). לחיבור אמיתי:
  webhook / Supabase / Resend ב-`handleSubmit` שב-`Contact.tsx`.

## נקודות מכוונות

- הכפתורים והשדות נבנו כפרימיטיבים מקומיים (`CtaButton`) ולא מעל `Button` של
  shadcn, כי המידות במקור (רדיוס 4px, ריפוד 18/40) דורשות דריסה כמעט מלאה של
  וריאנטי ברירת המחדל. שאר קומפוננטות shadcn זמינות כרגיל.
- `--gold` משמש על רקע כהה ו-`--gold-dark` על רקע קרם — זו הפרדה מכוונת מהמקור,
  ששומרת על ניגודיות תקינה בשני הרקעים.
