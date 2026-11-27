// The cart, and the bouquet being built. Lines are (size, palette, wrap,
// vase, plan) with a card note and a quantity, kept in the browser so a reload
// doesn't empty them. The builder's picks live here too, so the 3D bouquet and
// the panel always agree.

import { useSyncExternalStore } from "react";
import { FREE_DELIVERY, VASE_PRICE, planById, sizeById, type PaletteId, type PlanId, type SizeId, type WrapId } from "./catalog";

export interface Pick {
  size: SizeId;
  palette: PaletteId;
  wrap: WrapId;
  vase: boolean;
  plan: PlanId;
  note: string;
}

export interface Line extends Pick {
  id: string;
  qty: number;
}

interface CartState {
  lines: Line[];
  open: boolean;
  pick: Pick;
}

const KEY = "stamen-cart-v1";
const DELIVERY = 12;

function load(): Line[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((l) => l && typeof l.qty === "number" && sizeById(l.size)) : [];
  } catch {
    return [];
  }
}

let state: CartState = {
  lines: typeof window === "undefined" ? [] : load(),
  open: false,
  pick: { size: "classic", palette: "magenta", wrap: "kraft", vase: false, plan: "once", note: "" },
};
const listeners = new Set<() => void>();

function set(patch: Partial<CartState>) {
  state = { ...state, ...patch };
  if (patch.lines) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state.lines));
    } catch {
      /* private mode: the cart still works for this visit */
    }
  }
  listeners.forEach((l) => l());
}

export const cart = {
  get: () => state,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
  pick(patch: Partial<Pick>) {
    set({ pick: { ...state.pick, ...patch } });
  },
  add() {
    const p = state.pick;
    const id = `${p.size}-${p.palette}-${p.wrap}-${p.vase ? "v" : "n"}-${p.plan}-${p.note.trim()}`;
    const lines = [...state.lines];
    const at = lines.findIndex((l) => l.id === id);
    if (at >= 0) lines[at] = { ...lines[at], qty: Math.min(10, lines[at].qty + 1) };
    else lines.push({ ...p, note: p.note.trim(), id, qty: 1 });
    set({ lines, open: true });
  },
  setQty(id: string, qty: number) {
    const lines = state.lines.map((l) => (l.id === id ? { ...l, qty: Math.max(0, Math.min(10, qty)) } : l)).filter((l) => l.qty > 0);
    set({ lines });
  },
  remove(id: string) {
    set({ lines: state.lines.filter((l) => l.id !== id) });
  },
  setOpen(open: boolean) {
    set({ open });
  },
};

export function useCart() {
  return useSyncExternalStore(cart.subscribe, cart.get, cart.get);
}

/** one bouquet's price: the size, the vase, less the plan's saving */
export function unitPrice(p: Pick) {
  const base = sizeById(p.size).price + (p.vase ? VASE_PRICE : 0);
  return Math.round(base * (1 - planById(p.plan).off) * 100) / 100;
}

export function totals(lines: Line[]) {
  const subtotal = lines.reduce((s, l) => s + unitPrice(l) * l.qty, 0);
  const full = lines.reduce((s, l) => s + (sizeById(l.size).price + (l.vase ? VASE_PRICE : 0)) * l.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY ? 0 : DELIVERY;
  return {
    subtotal,
    savings: full - subtotal,
    delivery,
    total: subtotal + delivery,
    count: lines.reduce((n, l) => n + l.qty, 0),
    toFree: Math.max(0, FREE_DELIVERY - subtotal),
  };
}

export const money = (n: number) => `$${n % 1 === 0 ? n.toFixed(0) : n.toFixed(2)}`;
