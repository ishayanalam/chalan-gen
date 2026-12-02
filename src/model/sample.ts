import type { Invoice } from "./types";
import { calculateTotals } from "./calc";

export const sampleInvoice: Invoice = {
  invoiceNumber: "INV-2026-001",
  issueDate: "2026-12-02",
  currency: "BDT",
  customer: {
    name: "Tanvir Ahmed",
    phone: "+8801712345678",
    address: "House 14, Road 7, Dhanmondi, Dhaka",
  },
  items: [
  ],
  amountPaid: 150, 
};

// Verify calculations in terminal
const totals = calculateTotals(sampleInvoice);
console.log("Invoice Totals (in Paisa):", totals);