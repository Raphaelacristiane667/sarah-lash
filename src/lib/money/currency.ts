/**
 * Money helpers using integer cents to avoid float arithmetic.
 * Domain layer must never use float/double for currency math.
 */

export type MoneyCents = number;

export function toCents(reais: number): MoneyCents {
  return Math.round(reais * 100);
}

export function fromCents(cents: MoneyCents): number {
  return cents / 100;
}

export function calculateDepositCents(
  totalCents: MoneyCents,
  depositPercentage: number,
): MoneyCents {
  if (depositPercentage < 0 || depositPercentage > 100) {
    throw new Error("Deposit percentage must be between 0 and 100");
  }
  return Math.round((totalCents * depositPercentage) / 100);
}

export function calculateRemainingCents(
  totalCents: MoneyCents,
  paidCents: MoneyCents,
): MoneyCents {
  return Math.max(0, totalCents - paidCents);
}

export function formatCurrencyBRL(cents: MoneyCents): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(fromCents(cents));
}
