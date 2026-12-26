const amount = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Dominican pesos from whole cents. The country writes them alike in both languages. */
export const formatPesos = (cents: number) => `RD$${amount.format(cents / 100)}`;
