"use client";

/**
 * Panier côté navigateur.
 * Il ne stocke que slug / taille / couleur / quantité dans le
 * localStorage : le nom, le prix et la photo sont toujours relus
 * depuis data/products.ts (un prix modifié est donc à jour partout).
 */
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "@/data/products";
import { shippingCost } from "@/lib/shipping";
import { promoDiscount } from "@/lib/promo";
import { usePromoActive } from "@/lib/use-promo";

const STORAGE_KEY = "cart:v1";
const MAX_QTY = 10;

export type CartItem = {
  slug: string;
  size: string;
  color: string;
  quantity: number;
};

export type CartLine = CartItem & {
  key: string;
  product: Product;
  lineTotal: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  /** Remise de la promotion en cours (0 sinon) */
  discount: number;
  shipping: number;
  total: number;
  ready: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export const lineKey = (i: Pick<CartItem, "slug" | "size" | "color">) => `${i.slug}__${i.size}__${i.color}`;

/* ── Stockage navigateur (localStorage), lu via useSyncExternalStore ── */
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && cb(); // autres onglets
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

const getServerSnapshot = () => null; // côté serveur : panier pas encore lu

function parse(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((i) => getProduct(i?.slug)) : [];
  } catch {
    return [];
  }
}

function setItems(update: (prev: CartItem[]) => CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(update(parse(getSnapshot()))));
  } catch {
    /* stockage indisponible (navigation privée stricte) */
  }
  listeners.forEach((l) => l());
}

export function CartProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = raw !== null;
  const items = useMemo(() => parse(raw), [raw]);
  const [toast, setToast] = useState<{ name: string; id: number } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const addItem = useCallback<CartContextValue["addItem"]>((item, quantity = 1) => {
    setItems((prev) => {
      const key = lineKey(item);
      const existing = prev.find((i) => lineKey(i) === key);
      if (existing) {
        return prev.map((i) => (lineKey(i) === key ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + quantity) } : i));
      }
      return [...prev, { ...item, quantity: Math.min(MAX_QTY, quantity) }];
    });
    const product = getProduct(item.slug);
    if (product) {
      clearTimeout(toastTimer.current);
      setToast({ name: `${product.type} ${product.name}`, id: Date.now() });
      toastTimer.current = setTimeout(() => setToast(null), 4000);
    }
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => lineKey(i) !== key)
        : prev.map((i) => (lineKey(i) === key ? { ...i, quantity: Math.min(MAX_QTY, quantity) } : i)),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => lineKey(i) !== key));
  }, []);

  const clear = useCallback(() => setItems(() => []), []);

  const promoActive = usePromoActive();

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = items.flatMap((i) => {
      const product = getProduct(i.slug);
      return product ? [{ ...i, key: lineKey(i), product, lineTotal: product.price * i.quantity }] : [];
    });
    const subtotal = Math.round(lines.reduce((s, l) => s + l.lineTotal, 0) * 100) / 100;
    const discount = promoDiscount(
      lines.map((l) => ({ price: l.product.price, quantity: l.quantity })),
      promoActive,
    );
    const shipping = shippingCost(subtotal - discount);
    return {
      lines,
      count: lines.reduce((s, l) => s + l.quantity, 0),
      subtotal,
      discount,
      shipping,
      total: Math.round((subtotal - discount + shipping) * 100) / 100,
      ready,
      addItem,
      updateQuantity,
      removeItem,
      clear,
    };
  }, [items, ready, promoActive, addItem, updateQuantity, removeItem, clear]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:bottom-auto sm:top-24 sm:justify-end sm:px-8"
      >
        {toast && (
          <div
            key={toast.id}
            className="animate-fade-in pointer-events-auto flex w-full max-w-sm items-center justify-between gap-4 bg-ink px-5 py-4 text-cream shadow-lg"
          >
            <p className="text-sm">
              <span className="block text-[0.65rem] uppercase tracking-label text-cream/60">Ajouté au panier</span>
              {toast.name}
            </p>
            <Link
              href="/panier"
              className="shrink-0 text-[0.7rem] uppercase tracking-label underline underline-offset-4"
            >
              Voir le panier
            </Link>
          </div>
        )}
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}
