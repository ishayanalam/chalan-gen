import type { Invoice, LineItem, InvoiceTotals, Paisa } from "./types";

const PAISA_PER_TAKA = 100;

export function calculateLineTotal(item: LineItem): number {
  return item.unitPrice * item.quantity;
}

export function calculateSubtotal(items: LineItem[]): Paisa {
  return Math.round(
    items.reduce((sum, item) => sum + calculateLineTotal(item), 0),
  );
}

export function calculateTotals(invoice: Invoice) : InvoiceTotals{
    const subtotal = calculateSubtotal(invoice.items);
    const amountToPay = Math.round(subtotal / PAISA_PER_TAKA) * PAISA_PER_TAKA;
    const roundingAdjustment = amountToPay - subtotal;
    const due = Math.max(0, amountToPay - invoice.amountPaid);
    
    return { subtotal, roundingAdjustment, amountToPay, due };
}