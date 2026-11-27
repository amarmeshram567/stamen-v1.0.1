// The checkout hand-off. This is the one place the shop connects payments.
//
// Stripe Checkout: create a serverless function (or any server route) that
// takes the cart lines, builds Stripe line items from YOUR price IDs (never
// from prices sent by the browser), creates a Checkout Session (a subscription
// session for the weekly and fortnightly plans), and returns its URL. Then here:
// `const { url } = await fetch(...).then(r => r.json()); location.href = url;`
//
// Shopify: map each (size, palette, wrap, vase) to a variant ID and the plans
// to selling plans, then send the shopper to the store's cart permalink or use
// the Storefront API's cartCreate. The card note travels as a line property.
//
// Until one of those is wired, this returns a note and takes no payment details.

import type { Line } from "./cart";
import { totals, money } from "./cart";

export interface CheckoutResult {
  ok: boolean;
  title: string;
  message: string;
}

export async function startCheckout(lines: Line[]): Promise<CheckoutResult> {
  const t = totals(lines);
  return {
    ok: false,
    title: "Nearly there.",
    message: `Your order (${t.count} ${t.count === 1 ? "bouquet" : "bouquets"}, ${money(t.total)}) is ready. This studio's checkout hasn't been connected yet, so nothing was charged. Connect Stripe Checkout or Shopify in lib/stamen/checkout.ts to take payments.`,
  };
}
