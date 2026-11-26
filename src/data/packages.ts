import type { Localized } from "./types";

export type Package = {
  slug: string;
  name: Localized<string>;
  shortDescription: Localized<string>;
  durationLabel: Localized<string>;
  goodFor: Localized<string>;
  /** Tour slugs (see src/data/tours.ts) bundled into this package — "massage" included. */
  includesTourSlugs: string[];
  includesSurfLessons: boolean;
  /**
   * PROPOSED starting price per person, in USD — not yet confirmed by the
   * client. Roughly the sum of the included items' per-person rates with a
   * ~10% bundle discount.
   */
  priceFromPerPerson: number;
  /** Optional per-person price when booking solo (priceFromPerPerson is then the group rate). */
  individualPricePerPerson?: number;
  /** Card photo — reuses a tour/lesson photo rather than a copy of it. */
  image: string;
};

/**
 * TODO(client): confirm exact itineraries, day-by-day order, and pricing
 * before publishing — these are illustrative bundles based on the tours
 * and services described, not confirmed packages yet.
 */
export const packages: Package[] = [
  {
    slug: "surf-and-relax",
    name: { en: "Surf & Relax", es: "Surf y Relax" },
    shortDescription: {
      en: "Daily surf lessons paired with massages — built for travelers focused on surfing without the extra planning.",
      es: "Clases de surf diarias combinadas con masajes — pensado para viajeros enfocados en surfear sin planificación extra.",
    },
    durationLabel: { en: "1 day", es: "1 día" },
    goodFor: { en: "Surf-focused travelers", es: "Viajeros enfocados en el surf" },
    includesTourSlugs: ["massage"],
    includesSurfLessons: true,
    // Surf lesson $60 + massage $85 = $145
    // Group rate $145 pp; individual booking $155 pp
    priceFromPerPerson: 145,
    individualPricePerPerson: 155,
    image: "/images/surf-lessons/surf-lesson-puerto-viejo-5.jpg",
  },
  {
    slug: "weekend-taste",
    name: { en: "Weekend Taste of Puerto Viejo", es: "Fin de Semana Sabor Puerto Viejo" },
    shortDescription: {
      en: "Two days: one surf lesson, one jungle or water tour, and a massage to finish.",
      es: "Dos días: una clase de surf, un tour de selva o agua, y un masaje para cerrar.",
    },
    durationLabel: { en: "2 days", es: "2 días" },
    goodFor: { en: "Short trips & weekend visitors", es: "Viajes cortos y visitantes de fin de semana" },
    includesTourSlugs: ["waterfall-tour", "massage"],
    includesSurfLessons: true,
    // Surf $60 + waterfall $45 + massage $85 = $190
    // Group rate $190 pp; individual booking $200 pp
    priceFromPerPerson: 190,
    individualPricePerPerson: 200,
    image: "/images/tours/waterfall-tour-puerto-viejo-2.jpg",
  },
  {
    slug: "full-week-explorer",
    name: { en: "Full Week Explorer", es: "Explorador de Semana Completa" },
    shortDescription: {
      en: "Five days combining 3 surf lessons, a kayak tour, a night tour with exotic fruit tasting, a waterfall hike, and a massage.",
      es: "Cinco días que combinan 3 clases de surf, un tour en kayak, un tour nocturno con degustación de frutas exóticas, una caminata a la cascada y un masaje.",
    },
    durationLabel: { en: "5 days", es: "5 días" },
    goodFor: { en: "Travelers who want to see it all", es: "Viajeros que quieren verlo todo" },
    includesTourSlugs: ["kayak-tour", "night-tour", "waterfall-tour", "massage"],
    includesSurfLessons: true,
    // Group: 3 surf lessons (3 × $60 = $180) + kayak $50 + night $45 + waterfall $45 + massage $85 = $405
    // Individual: 3 surf lessons (3 × $65 = $195) + same tours & massage = $420
    priceFromPerPerson: 405,
    individualPricePerPerson: 420,
    image: "/images/tours/kayak-tour-puerto-viejo-2.jpg",
  },
];
