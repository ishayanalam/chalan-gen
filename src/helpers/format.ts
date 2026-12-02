import type { Taka } from "../model/types";

// Change this one constant to switch number grouping. Try "en-US" for 1,250,000.00
const LOCALE = "en-BD";

// Formatters are created once and reused
const moneyFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const signedMoneyFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: "exceptZero", // +0.25, -0.50, and 0.00 with no sign
});

// UTC so "2026-12-02" never shows as the previous day in any time zone
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatTaka(amount: Taka): string {
  return moneyFormatter.format(amount);
}

export function formatSignedTaka(amount: Taka): string {
  return signedMoneyFormatter.format(amount);
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  // An invalid string would make format() throw, so show it as typed
  if (Number.isNaN(date.getTime())) return iso;
  return dateFormatter.format(date);
}