import type { Invoice, LineItem, InvoiceTotals, Taka } from "./types";
const roundToPoisha = (x: number): number => Math.round(x * 100) / 100;

export function calculateLineTotal(item: LineItem): number {
  return item.unitPrice * item.quantity;
}

export function calculateSubtotal(items: LineItem[]): Taka {
  return items.reduce((sum, item) => sum + calculateLineTotal(item), 0);
}

export function calculateTotals(invoice: Invoice): InvoiceTotals {
  const subtotal = calculateSubtotal(invoice.items);
  const amountToPay = Math.ceil(subtotal - 0.5);
  const roundingAdjustment = Number((amountToPay - subtotal).toFixed(2));
  const due = Math.max(0, roundToPoisha(amountToPay - invoice.amountPaid));
  const overpaid = Math.max(0, roundToPoisha(invoice.amountPaid - amountToPay));
  return { subtotal, roundingAdjustment, amountToPay, due, overpaid };
}
