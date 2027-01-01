/**
 * Converts a price string like "$29.99" or "Item total: $29.99" into a number (29.99).
 */
export function parsePrice(priceText: string): number {
  const cleaned = priceText.replace(/[^0-9.]/g, '');
  return parseFloat(cleaned);
}

/**
 * Calculates expected total from an array of item prices.
 */
export function sumPrices(prices: number[]): number {
  const total = prices.reduce((acc, curr) => acc + curr, 0);
  return Number(total.toFixed(2));
}