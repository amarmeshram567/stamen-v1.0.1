// The bag and the checkout hand-off. `startCheckout` in lib/stamen/checkout.ts
// is where a studio wires Stripe Checkout or Shopify. Until then it shows the
// order and says so, and takes no payment details.

import { useEffect, useState } from "react";
import { X, Minus, Plus, Trash2, Lock } from "lucide-react";
import { FREE_DELIVERY, paletteById, planById, sizeById, wrapById } from "@/lib/stamen/catalog";
import { cart, money, totals, unitPrice, useCart } from "@/lib/stamen/cart";
import { startCheckout, type CheckoutResult } from "@/lib/stamen/checkout";
import { scrollToId } from "./Stage";

export default function Cart() {
  const { lines, open } = useCart();
  const t = totals(lines);
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const checkout = async () => {
    setBusy(true);
    try {
      setResult(await startCheckout(lines));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-[#2a0a1c]/50 transition-opacity duration-500"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
        onClick={() => cart.setOpen(false)}
        aria-hidden
      />
      <aside
        className="stamen-card fixed bottom-0 right-0 top-0 z-[60] flex w-full max-w-[460px] flex-col shadow-2xl"
        style={{ transform: open ? "translateX(0)" : "translateX(105%)", transition: "transform .7s cubic-bezier(0.65, 0, 0.35, 1)" }}
        aria-label="Bag"
        aria-hidden={!open}
        {...((!open ? { inert: "" } : {}) as Record<string, string>)}
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5">
          <div>
            <p className="stamen-serif text-[34px]">Your bag</p>
            <p className="stamen-mono mt-1 text-[11px] text-[var(--ink-soft)]">
              {t.count} {t.count === 1 ? "bouquet" : "bouquets"}
            </p>
          </div>
          <button onClick={() => cart.setOpen(false)} className="rounded-full border border-[var(--line)] p-2.5" aria-label="Close the bag">
            <X size={16} />
          </button>
        </div>

        <div className="px-6 pt-4">
          <p className="text-[13px]">
            {t.subtotal === 0 ? `Free delivery over $${FREE_DELIVERY}.` : t.toFree > 0 ? `${money(t.toFree)} from free delivery.` : "Free delivery. It goes out in bud, a water tube on every stem."}
          </p>
          <div className="mt-2 h-[4px] overflow-hidden rounded-full bg-[var(--chip)]">
            <div className="h-full rounded-full bg-[#d6176f] transition-[width] duration-500" style={{ width: `${Math.min(100, (t.subtotal / FREE_DELIVERY) * 100)}%` }} />
          </div>
        </div>

        <ul className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 && (
            <li className="py-16 text-center">
              <p className="stamen-serif text-[30px]">
                Nothing in bud <em>yet.</em>
              </p>
              <button
                className="mt-6 rounded-full bg-[#d6176f] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-white"
                onClick={() => {
                  cart.setOpen(false);
                  scrollToId("build");
                }}
              >
                Build a bouquet
              </button>
            </li>
          )}
          {lines.map((l) => {
            const size = sizeById(l.size);
            const pal = paletteById(l.palette);
            return (
              <li key={l.id} className="flex gap-4 border-b border-[var(--line)] py-4">
                <Posy colors={pal.swatch} paper={wrapById(l.wrap).paper} />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="stamen-serif text-[22px]">
                        {size.name}, <em>{pal.name.toLowerCase()}</em>
                      </p>
                      <p className="stamen-mono mt-1 text-[11px] text-[var(--ink-soft)]">
                        {size.stems} stems · {l.vase ? "in the vase" : `${wrapById(l.wrap).name} wrap`} · {planById(l.plan).name}
                      </p>
                      {l.note && <p className="mt-1.5 text-[12.5px] italic text-[var(--ink-soft)]">“{l.note}”</p>}
                    </div>
                    <p className="stamen-mono text-[13px]">{money(unitPrice(l) * l.qty)}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-full border border-[var(--line)]">
                      <button className="p-2" onClick={() => cart.setQty(l.id, l.qty - 1)} aria-label="One less">
                        <Minus size={13} />
                      </button>
                      <span className="stamen-mono w-6 text-center text-[13px]">{l.qty}</span>
                      <button className="p-2" onClick={() => cart.setQty(l.id, l.qty + 1)} aria-label="One more">
                        <Plus size={13} />
                      </button>
                    </div>
                    <button onClick={() => cart.remove(l.id)} className="p-2 text-[var(--ink-soft)] hover:text-[var(--ink)]" aria-label={`Remove the ${size.name} bouquet`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {lines.length > 0 && (
          <div className="border-t border-[var(--line)] px-6 pb-6 pt-4">
            <Row k="Subtotal" v={money(t.subtotal)} />
            {t.savings > 0 && <Row k="Plan savings" v={`-${money(t.savings)}`} />}
            <Row k="Delivery" v={t.delivery === 0 ? "Free" : money(t.delivery)} />
            <div className="mt-2 flex items-baseline justify-between border-t border-[var(--line)] pt-3">
              <span className="stamen-serif text-[26px]">Total</span>
              <span className="stamen-serif text-[26px]">{money(t.total)}</span>
            </div>
            <button
              onClick={checkout}
              disabled={busy}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#d6176f] py-4 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white transition-transform active:scale-[0.99] disabled:opacity-60"
            >
              <Lock size={14} /> {busy ? "One moment" : "Checkout"}
            </button>
          </div>
        )}
      </aside>

      {result && <CheckoutNote result={result} onClose={() => setResult(null)} />}
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between py-1 text-[14px]">
      <span className="text-[var(--ink-soft)]">{k}</span>
      <span className="stamen-mono">{v}</span>
    </div>
  );
}

/** a tiny posy for the bag: three blooms over a paper cone */
function Posy({ colors, paper }: { colors: string[]; paper: string }) {
  return (
    <svg viewBox="0 0 48 64" className="h-[72px] w-[54px] shrink-0" aria-hidden>
      <path d="M8 26 L24 62 L40 26 Z" fill={paper} />
      <circle cx="16" cy="20" r="9" fill={colors[0]} />
      <circle cx="31" cy="16" r="10" fill={colors[1]} />
      <circle cx="25" cy="27" r="8" fill={colors[2]} />
      <circle cx="31" cy="16" r="2.4" fill="#2a0a1c" opacity="0.6" />
    </svg>
  );
}

function CheckoutNote({ result, onClose }: { result: CheckoutResult; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#2a0a1c]/60 p-4" role="dialog" aria-modal aria-label="Checkout">
      <div className="stamen-card w-full max-w-[440px] rounded-[28px] p-7">
        <p className="eyebrow stamen-mono text-[10px] uppercase tracking-[0.22em] text-[var(--ink-soft)]">Checkout</p>
        <p className="stamen-serif mt-2 text-[40px]">{result.title}</p>
        <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--ink-soft)]">{result.message}</p>
        <button onClick={onClose} className="mt-6 w-full rounded-full bg-[#2a0a1c] py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white">
          Back to the studio
        </button>
      </div>
    </div>
  );
}
