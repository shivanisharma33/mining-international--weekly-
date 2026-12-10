// IMW 2027 delegate passes.
// TODO: names, dates and prices below are PLACEHOLDERS — replace with the
// confirmed pass list (or load it from Strapi) before going live.

export type PassCategory = "bundle" | "conference" | "evening" | "golf";

export type DelegatePass = {
  id: string;
  name: string;
  category: PassCategory;
  date: string;
  venue: string;
  description: string;
  includes: string[];
  priceCad: number;
  featured?: boolean;
  tag?: string;
};

export const PROCESSING_FEE_RATE = 0.13;

export const CATEGORY_LABELS: Record<PassCategory, string> = {
  bundle: "Week passes",
  conference: "Conference",
  evening: "Evenings",
  golf: "Golf",
};

export const DELEGATE_PASSES: DelegatePass[] = [
  {
    id: "all-access-week",
    name: "All-Access Week Pass",
    category: "bundle",
    date: "May 31 – June 4, 2027",
    venue: "All IMW venues",
    description:
      "The complete International Mining Week: every conference day, every evening and the golf day.",
    includes: ["3 conference days", "5 evening events", "Golf day", "Priority seating"],
    priceCad: 2450,
    featured: true,
    tag: "Best value",
  },
  {
    id: "conference-three-day",
    name: "Three-Day Conference Pass",
    category: "conference",
    date: "June 1 – 3, 2027",
    venue: "Québec City Convention Centre",
    description: "Plenary sessions, keynotes and industry panels across all three conference days.",
    includes: ["All plenary sessions", "Delegate lunches", "Networking lounge"],
    priceCad: 1495,
  },
  {
    id: "conference-day",
    name: "Conference Day Pass",
    category: "conference",
    date: "Choose one day · June 1 – 3",
    venue: "Québec City Convention Centre",
    description: "A single day of plenary programming at the Convention Centre, 200 level.",
    includes: ["One conference day", "Delegate lunch"],
    priceCad: 650,
  },
  {
    id: "golf-day",
    name: "Golf Day",
    category: "golf",
    date: "Monday, May 31, 2027",
    venue: "Québec City area",
    description: "Kick off the week on the course with industry peers, partners and investors.",
    includes: ["18 holes & cart", "Lunch on course", "Awards reception"],
    priceCad: 395,
  },
  {
    id: "opening-reception",
    name: "Opening Reception",
    category: "evening",
    date: "Monday, May 31, 2027 · Evening",
    venue: "Old Québec",
    description: "The official welcome to International Mining Week in the heart of Old Québec.",
    includes: ["Cocktails & canapés", "Welcome address"],
    priceCad: 225,
  },
  {
    id: "gentile-showcase",
    name: "Michael Gentile's Showcase",
    category: "evening",
    date: "Monday, May 31, 2027",
    venue: "Québec City, QC",
    description: "An exclusive showcase hosted by Michael Gentile as part of IMW 2027 programming.",
    includes: ["Showcase access", "Hosted reception"],
    priceCad: 195,
    tag: "Limited",
  },
  {
    id: "networking-evenings",
    name: "Networking Evenings",
    category: "evening",
    date: "June 1 – 3, 2027 · Evenings",
    venue: "Partner venues, Québec City",
    description: "Three curated evenings with delegates, issuers, investors and government partners.",
    includes: ["3 evening events", "Hosted bar"],
    priceCad: 450,
  },
  {
    id: "closing-gala",
    name: "Closing Gala Dinner",
    category: "evening",
    date: "Thursday, June 3, 2027 · Evening",
    venue: "Québec City",
    description: "A seated gala dinner to close the conference programme in style.",
    includes: ["Three-course dinner", "Wine pairing", "Gala programme"],
    priceCad: 395,
    tag: "Black tie",
  },
];

/**
 * TODO: replace with a server-side check (route handler or server action).
 * Anything in client code is visible to visitors, so this demo list must not
 * hold real codes.
 */
const DEMO_ACCESS_CODES = ["IMW2027"];

export async function verifyAccessCode(code: string): Promise<boolean> {
  await new Promise((r) => setTimeout(r, 450));
  return DEMO_ACCESS_CODES.includes(code.trim().toUpperCase());
}

export const formatCad = (value: number) => {
  const digits = Number.isInteger(value) ? 0 : 2;
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
};
