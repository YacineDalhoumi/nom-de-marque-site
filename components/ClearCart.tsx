"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

/** Vide le panier une fois le paiement confirmé. */
export function ClearCart() {
  const { clear, ready } = useCart();
  useEffect(() => {
    if (ready) clear();
  }, [ready, clear]);
  return null;
}
