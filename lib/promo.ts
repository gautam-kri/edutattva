/* ============================================================
   Site-wide promotion slot.

   TO TAKE THE PROMOTION DOWN: set `activePromo` to null (bottom of file).
   TO PUT A NEW ONE UP:        add a Promo object and point `activePromo` at it.

   Nothing else in the codebase needs to change. When `activePromo` is null the
   notice is not rendered at all and the site behaves as if it never existed.
   `showFrom` / `showUntil` additionally gate it at runtime, so a promo can be
   scheduled ahead of time and will retire itself without a redeploy.
   ============================================================ */

export type Promo = {
  /** Stable id — also the sessionStorage key, so a new promo re-shows itself. */
  id: string;
  title: string;
  eyebrow: string;
  grades: string;
  gradesShort: string;
  blurb: string;
  blurbShort: string;
  /** Summary line shown in the collapsed bar on large screens. */
  barSummary: string;
  details: { k: string; v: string }[];
  /**
   * Registration fee, shown on the register button. Omit it together with the
   * two form URLs when registration has not opened yet.
   */
  price?: string;
  /** Google Form embed URL (…/viewform?embedded=true). */
  formEmbedUrl?: string;
  /** Same form, for the "open in a new tab" fallback. */
  formUrl?: string;
  /** Optional downloadable brochure, served from /public. No button if absent. */
  brochureUrl?: string;
  enquiryMessage: string;
  /**
   * Countdown target, ISO 8601 with offset. Omit it while no date is fixed:
   * `announcement` then takes the countdown's place in the panel and in the
   * collapsed bar, and the register button gives way to an enquiry button.
   */
  registrationCloses?: string;
  /**
   * Stands in for the countdown while a date is pending. `pill` is the small
   * gold capsule (it also appears in the collapsed bar, so keep it short),
   * `headline` the bold line under it, `note` the sentence below that.
   */
  announcement?: { pill: string; headline: string; note: string };
  /** Optional display window. Omit either side to leave it open-ended. */
  showFrom?: string;
  showUntil?: string;
};

/*
 * No date is fixed for the next edition, so this entry runs in "announcement"
 * mode: no `registrationCloses`, no form and no fee, which swaps the countdown
 * for `announcement` and the register button for an enquiry button.
 *
 * TO OPEN REGISTRATION: restore `registrationCloses`, `price`, `formEmbedUrl`
 * and `formUrl` (the 2026 values are noted under this object for reference),
 * put the real date back into `details`, and drop `announcement`. Nothing else
 * needs to change — PromoNotice reads these fields to decide which mode it
 * is in.
 */
const merit2027: Promo = {
  id: "merit-2027",
  title: "MERIT 2027",
  eyebrow: "Scholarship cum Admission Test",
  grades: "Grades 5 to 11",
  gradesShort: "Class 5–11",
  blurb:
    "Recognise the potential. Plan the next step. A free subject-wise report, a preparation roadmap, and scholarship & admission consideration for Foundation, JEE and NEET.",
  blurbShort:
    "For grades 5 to 11 — a free subject-wise report, a preparation roadmap, and scholarship & admission consideration.",
  barSummary: "Scholarship cum Admission Test · Class 5–11 · Foundation, JEE & NEET",
  details: [
    { k: "Test date", v: "To be announced" },
    { k: "Grades", v: "5 to 11" },
    { k: "Mode", v: "Offline, MCQ" },
    { k: "Duration", v: "2–3 hrs" },
  ],
  announcement: {
    pill: "Dates to be announced",
    headline: "The next MERIT is being scheduled.",
    note: "Write to us for the exact dates.",
  },
  brochureUrl: "/merit-brochure-26.pdf",
  enquiryMessage: "I'd like to know when the next MERIT test is being held",
  /* No `showUntil`: the banner stays up until a new promo replaces it, or
     until `activePromo` is set to null. */
};

/*
 * The 2026 edition, kept only so its registration details are to hand when the
 * next one opens. It is not referenced by `activePromo` and ships nowhere.
 *
 *   price:        "₹200"
 *   formUrl:      "https://forms.gle/htzXa1U7LedMKymZ8"
 *   formEmbedUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe2NzdQYkyDSJLc7I"
 *                 + "XumbvXLy-W8fuwwJgYk7ILOZvwAfZP-A/viewform?embedded=true"
 *   test date:    Sun, 25 Oct 2026
 */

/** The promotion currently on the site. Set to null to remove it. */
export const activePromo: Promo | null = merit2027;

/** True when `promo` exists and `now` falls inside its display window. */
export function isPromoLive(promo: Promo | null, now: number = Date.now()): promo is Promo {
  if (!promo) return false;
  if (promo.showFrom && now < new Date(promo.showFrom).getTime()) return false;
  if (promo.showUntil && now > new Date(promo.showUntil).getTime()) return false;
  return true;
}
