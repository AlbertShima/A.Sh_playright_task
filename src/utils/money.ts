/** Money is handled in integer cents to avoid floating point errors. */
export type Cents = number;

/** "$29.99", "Item total: $39.98", "Tax: $3.20" -> 2999 / 3998 / 320 */
export function parseMoney(text: string): Cents {
  const match = text.match(/\$\s*([\d,]+(?:\.\d{1,2})?)/);
  if (!match) throw new Error(`No money amount found in "${text}"`);
  return Math.round(Number.parseFloat(match[1].replace(/,/g, "")) * 100);
}

export const sumCents = (values: Cents[]): Cents => values.reduce((total, value) => total + value, 0);

export const formatCents = (value: Cents): string => `$${(value / 100).toFixed(2)}`;
