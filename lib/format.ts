const formatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** 89 → « 89 € » · 89.5 → « 89,50 € » */
export function formatPrice(value: number) {
  const s = formatter.format(value);
  return Number.isInteger(value)
    ? s
    : new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
}
