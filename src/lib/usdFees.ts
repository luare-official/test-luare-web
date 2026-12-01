// Reference conversion for display only. All source fees remain in JPY.
// Rounded from the market rate on 2026-12-01; update the reference date and rate together.
export const JPY_PER_USD = 160;

export function formatUsdFee(jpy: number): string {
  return "US$" + (jpy / JPY_PER_USD).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
}
