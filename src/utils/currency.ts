/**
 * Demo conversion is centralized here.
 *
 * The brief included two conflicting figures: "1 PKR = 0.13 USD" and
 * "Rs 100 = $0.36". We follow the concrete example (and the market-scale
 * relationship): Rs 100 ≈ $0.36, i.e. roughly 278 PKR per USD.
 *
 * Seeded and editable demo records store PKR amounts. USD values are converted
 * once, at seed/config time, through usdToPkr().
 */
export const PKR_PER_USD = 278

export function usdToPkr(usdAmount: number): number {
  return Math.round(usdAmount * PKR_PER_USD)
}

export function formatPkr(pkrAmount: number): string {
  return `Rs ${Math.round(pkrAmount).toLocaleString('en-PK')}`
}

export function formatPkrCompact(pkrAmount: number): string {
  const value = Math.round(pkrAmount)
  if (value >= 10_000_000) return `Rs ${(value / 10_000_000).toFixed(1)}cr`
  if (value >= 100_000) return `Rs ${(value / 100_000).toFixed(1)}lac`
  if (value >= 1_000) return `Rs ${Math.round(value / 1_000)}k`
  return `Rs ${value.toLocaleString('en-PK')}`
}
