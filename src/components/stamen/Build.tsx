// Build a bouquet: the order form beside the live bouquet. Every pick goes to
// the cart's shared pick, which the 3D bouquet follows: the size and palette
// rebuild it, the wrap recolors it, the vase stands it up.

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { FREE_DELIVERY, PALETTES, PLANS, SIZES, VASE_PRICE, WRAPS } from "@/lib/stamen/catalog";
import { cart, money, unitPrice, useCart } from "@/lib/stamen/cart";

const opt = "rounded-[14px] border px-3 py-2.5 text-left transition-colors";
const on = "border-[var(--ink)] bg-[var(--chip)]";
const off = "border-[var(--line)] hover:border-[var(--ink-faint)]";

export default function Build() {
  const { pick } = useCart();
  const [added, setAdded] = useState(false);
  const price = unitPrice(pick);
  return (
    <section id="build" data-scene="build" className="relative h-[200vh]">
      <h2 className="sr-only">Build a bouquet</h2>
      <div className="sticky-stage">
        <div className="absolute inset-x-3 bottom-3 top-[46vh] flex md:inset-x-auto md:bottom-auto md:right-[4vw] md:top-[50%] md:w-[440px] md:-translate-y-1/2 lg:right-[6vw]">
          <div className="stamen-card pointer-events-auto flex max-h-full w-full flex-col overflow-hidden rounded-[28px] shadow-[0_30px_80px_-30px_rgba(42,10,28,0.45)] md:max-h-[86vh]">
            <div className="flex items-end justify-between gap-4 border-b border-[var(--line)] px-6 pb-4 pt-5">
              <div>
                <p className="eyebrow">Build a bouquet</p>
                <p className="stamen-serif mt-2 text-[30px] md:text-[34px]">
                  Yours, <em>in bud</em> by Friday.
                </p>
              </div>
              <p className="stamen-serif shrink-0 text-[30px]">{money(price)}</p>
            </div>

            <div className="stamen-noscroll flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <Group label="Size">
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map((s) => (
                    <button key={s.id} onClick={() => cart.pick({ size: s.id })} className={`${opt} ${pick.size === s.id ? on : off}`} aria-pressed={pick.size === s.id}>
                      <span className="stamen-serif block text-[20px]">{s.name}</span>
                      <span className="stamen-mono block text-[10.5px] text-[var(--ink-soft)]">
                        {s.stems} stems · {money(s.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </Group>

              <Group label="Color story" hint={PALETTES.find((p) => p.id === pick.palette)?.note}>
                <div className="grid grid-cols-4 gap-2">
                  {PALETTES.map((p) => (
                    <button key={p.id} onClick={() => cart.pick({ palette: p.id })} className={`${opt} flex flex-col items-center gap-2 ${pick.palette === p.id ? on : off}`} aria-pressed={pick.palette === p.id}>
                      <span className="flex -space-x-1.5">
                        {p.swatch.map((c, i) => (
                          <span key={i} className="h-5 w-5 rounded-full ring-2 ring-[#fff6f4]" style={{ background: c }} />
                        ))}
                      </span>
                      <span className="text-[12.5px] font-medium">{p.name}</span>
                    </button>
                  ))}
                </div>
              </Group>

              <Group label={pick.vase ? "Vessel" : "Wrap"}>
                <div className="flex flex-wrap gap-2">
                  {WRAPS.map((w) => (
                    <button
                      key={w.id}
                      onClick={() => cart.pick({ wrap: w.id, vase: false })}
                      className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[12.5px] ${!pick.vase && pick.wrap === w.id ? on : off}`}
                      aria-pressed={!pick.vase && pick.wrap === w.id}
                    >
                      <span className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: w.paper }} />
                      {w.name}
                    </button>
                  ))}
                  <button
                    onClick={() => cart.pick({ vase: !pick.vase })}
                    className={`flex items-center gap-2 rounded-full border px-3 py-2 text-[12.5px] ${pick.vase ? on : off}`}
                    aria-pressed={pick.vase}
                  >
                    <span className="h-4 w-3 rounded-b-[6px] rounded-t-[3px] bg-[#ece3da] ring-1 ring-black/15" />
                    In our stoneware vase, +{money(VASE_PRICE)}
                  </button>
                </div>
              </Group>

              <Group label="How often">
                <div className="grid grid-cols-3 gap-2">
                  {PLANS.map((p) => (
                    <button key={p.id} onClick={() => cart.pick({ plan: p.id })} className={`${opt} ${pick.plan === p.id ? on : off}`} aria-pressed={pick.plan === p.id}>
                      <span className="block text-[13px] font-medium leading-tight">{p.name}</span>
                      <span className="stamen-mono mt-1 block text-[10px] text-[var(--ink-soft)]">{p.note}</span>
                    </button>
                  ))}
                </div>
              </Group>

              <Group label="The card" hint={`${140 - pick.note.length} left`}>
                <textarea
                  value={pick.note}
                  maxLength={140}
                  rows={2}
                  onChange={(e) => cart.pick({ note: e.target.value })}
                  placeholder="Write something. We'll write it out by hand."
                  className="w-full resize-none rounded-[14px] border border-[var(--line)] bg-transparent px-3 py-2.5 text-[14px] outline-none placeholder:text-[var(--ink-faint)] focus:border-[var(--ink)]"
                />
              </Group>
            </div>

            <div className="border-t border-[var(--line)] px-6 pb-5 pt-4">
              <button
                onClick={() => {
                  cart.add();
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1800);
                }}
                className="flex w-full items-center justify-between rounded-full bg-[#d6176f] px-6 py-4 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#a80f55]"
              >
                <span className="flex items-center gap-2">
                  {added ? <Check size={16} /> : <ShoppingBag size={16} />}
                  {added ? "In the bag" : "Add to bag"}
                </span>
                <span className="stamen-mono">{money(price)}</span>
              </button>
              <p className="stamen-mono mt-3 text-center text-[10.5px] text-[var(--ink-soft)]">Same day in the city before 2 p.m. · Free delivery over {money(FREE_DELIVERY)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Group({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <p className="stamen-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--ink-soft)]">{label}</p>
        {hint && <p className="text-[12px] italic text-[var(--ink-soft)]">{hint}</p>}
      </div>
      {children}
    </div>
  );
}
