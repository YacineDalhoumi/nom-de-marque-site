import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Panier",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <PageHeader title="Votre panier" />
      <CartView />
    </>
  );
}
