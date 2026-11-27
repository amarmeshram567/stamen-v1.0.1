// What STAMEN sells, and the facts the page tells. Change the shop here: the
// bouquet sizes and what goes in them, the color stories, the wraps, delivery
// plans and prices, the stem library and the care guide.

import type { Recipe } from "./bouquet";
import type { SpeciesId } from "./flora";

export type SizeId = "petite" | "classic" | "grand";
export type PaletteId = "magenta" | "blush" | "wine" | "wild";
export type WrapId = "kraft" | "blush" | "magenta" | "ink";
export type PlanId = "once" | "weekly" | "fortnight";

export const SIZES: { id: SizeId; name: string; stems: number; price: number; note: string; recipe: Omit<Recipe, "tone"> }[] = [
  {
    id: "petite",
    name: "Petite",
    stems: 12,
    price: 58,
    note: "A kitchen table",
    recipe: { stems: { peony: 1, rose: 2, ranunculus: 2, tulip: 1, anemone: 2, cosmos: 1 }, eucalyptus: 3, radius: 0.25 },
  },
  {
    id: "classic",
    name: "Classic",
    stems: 19,
    price: 88,
    note: "The one we make most",
    recipe: { stems: { peony: 2, rose: 3, ranunculus: 3, tulip: 2, anemone: 3, cosmos: 2 }, eucalyptus: 4, radius: 0.3 },
  },
  {
    id: "grand",
    name: "Grand",
    stems: 30,
    price: 128,
    note: "A hallway, a wedding, an apology",
    recipe: { stems: { peony: 4, rose: 4, ranunculus: 5, tulip: 4, anemone: 4, cosmos: 3 }, eucalyptus: 6, radius: 0.36 },
  },
];

type Look = [[string, string, string], [string, string, string]];

export const PALETTES: { id: PaletteId; name: string; note: string; swatch: string[]; tone: number; looks?: Partial<Record<SpeciesId, Look>> }[] = [
  { id: "magenta", name: "Magenta", note: "Our house color, loud and warm", swatch: ["#c2185b", "#e8478c", "#5e0a32"], tone: 0.15 },
  { id: "blush", name: "Blush", note: "Pale pinks and cream", swatch: ["#f4b6cb", "#fde2e2", "#e9a2ab"], tone: 1 },
  {
    id: "wine",
    name: "Wine",
    note: "Deep, dark, after eight",
    swatch: ["#5b0b2a", "#8e1640", "#2a0618"],
    tone: 0,
    looks: {
      peony: [["#2a0412", "#6e0b2c", "#a3204a"], ["#3b0718", "#80112f", "#b12a50"]],
      rose: [["#2c0512", "#6a0d2b", "#a5294e"], ["#3a0816", "#7c1534", "#b8405f"]],
      ranunculus: [["#2a0412", "#7a0c33", "#b81d4f"], ["#30051a", "#5e0b3f", "#8e1d63"]],
      tulip: [["#1c0418", "#4a0b3a", "#7a1a5c"], ["#24051a", "#5a0c2c", "#8c1c45"]],
      anemone: [["#120310", "#5a0a34", "#8e1652"], ["#120310", "#4e0a40", "#7d1a63"]],
      cosmos: [["#3a0620", "#7a0c3e", "#a8205a"], ["#3a0620", "#7a0c3e", "#a8205a"]],
    },
  },
  { id: "wild", name: "Wild", note: "A bit of everything", swatch: ["#d0175f", "#ffb19f", "#efe2ea"], tone: 0.5 },
];

export const WRAPS: { id: WrapId; name: string; paper: string; ribbon: string }[] = [
  { id: "kraft", name: "Kraft", paper: "#c9a27c", ribbon: "#f4ead8" },
  { id: "blush", name: "Blush tissue", paper: "#f6cfda", ribbon: "#c2185b" },
  { id: "magenta", name: "Magenta", paper: "#c0195e", ribbon: "#fff3f6" },
  { id: "ink", name: "Ink", paper: "#1f1a1e", ribbon: "#e8478c" },
];

export const PLANS: { id: PlanId; name: string; note: string; off: number }[] = [
  { id: "once", name: "Just this once", note: "No strings", off: 0 },
  { id: "weekly", name: "Every Friday", note: "Save 15%, skip any week", off: 0.15 },
  { id: "fortnight", name: "Every other Friday", note: "Save 10%, skip any week", off: 0.1 },
];

export const VASE_PRICE = 36;
export const FREE_DELIVERY = 80;

export const sizeById = (id: SizeId) => SIZES.find((s) => s.id === id)!;
export const paletteById = (id: PaletteId) => PALETTES.find((p) => p.id === id)!;
export const wrapById = (id: WrapId) => WRAPS.find((w) => w.id === id)!;
export const planById = (id: PlanId) => PLANS.find((p) => p.id === id)!;

/** the stem library: the flowers we build with */
export const STEMS: { id: SpeciesId; season: string; vase: string; note: string; stage: string }[] = [
  { id: "peony", season: "May to July", vase: "5 to 7 days", stage: "Sent as a soft marshmallow bud", note: "A fist of tissue that opens to the size of your hand. Overnight, sometimes; you'll hear it." },
  { id: "rose", season: "All year", vase: "7 to 10 days", stage: "Sent with the outer petals just loosening", note: "Garden roses, not the long-stem kind: cupped, quartered, and they actually smell of rose." },
  { id: "ranunculus", season: "January to May", vase: "8 to 12 days", stage: "Sent at color break", note: "Paper-thin petals in a perfect spiral. The longest-lasting thing we sell." },
  { id: "tulip", season: "December to April", vase: "5 to 8 days", stage: "Sent closed", note: "Tulips keep growing in the vase and bend to find the light. Let them." },
  { id: "anemone", season: "October to May", vase: "6 to 9 days", stage: "Sent as the bud turns", note: "Opens every morning and closes every night. That black center is all stamen." },
  { id: "cosmos", season: "July to October", vase: "4 to 6 days", stage: "Sent open, it's how they travel", note: "A garden flower, cut that morning. Light as a moth, gone in a week, worth it." },
];

/** where the time-lapse is, as a florist would say it */
export function stageOf(bloom: number) {
  if (bloom < 0.1) return "Tight bud";
  if (bloom < 0.28) return "Color break";
  if (bloom < 0.48) return "Cup";
  if (bloom < 0.72) return "Opening";
  if (bloom < 0.94) return "Full bloom";
  return "Blown";
}

export const CARE = [
  { q: "Why do you send them in bud?", a: "So the best days happen at your place, not in a van. A bud travels well, drinks well, and opens on your table over two or three days. You get the whole show." },
  { q: "What do I do when they arrive?", a: "Cut a centimeter off every stem at an angle with a sharp knife, into a clean vase of cool water with the food sachet. Strip any leaves that would sit below the water." },
  { q: "How long will they last?", a: "Most of a bouquet looks its best for about a week; ranunculus and roses often go ten days. Change the water every other day and re-cut the stems when you do." },
  { q: "Where should I put them?", a: "Somewhere you'll see them, out of direct sun and away from the fruit bowl. Ripening fruit gives off ethylene, which tells flowers to finish early." },
  { q: "When do you deliver?", a: "Same day across the city for orders before 2 p.m., by our own couriers. Everywhere else, next day by overnight courier, packed in bud with a water tube on every stem." },
  { q: "Can I change or skip a subscription?", a: "Any week, up to Tuesday midnight before a Friday delivery. Change the size, the palette or the address, or pause it for as long as you like." },
  { q: "The petals fell. Is that bad?", a: "That's the end of a good bouquet, not a fault. Peonies and anemones drop their petals all at once when they're done. Press a few in a book." },
];
