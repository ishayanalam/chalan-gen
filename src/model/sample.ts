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
    {
      id: 1,
      productName: "Mechanical Keyboard",
      unitPrice: 10, 
      quantity: 1,
    },
    {
      id: 2,
      productName: "USB-C Braided Cable",
      unitPrice: 12.33,
      quantity: 2,
    },
    {
      id: 3,
      productName: "Wireless Mouse",
      unitPrice: 11.75, 
      quantity: 3,
    },
  ],
  amountPaid: 150, 
};

// Verify calculations in terminal
const totals = calculateTotals(sampleInvoice);
console.log("Invoice Totals (in Paisa):", totals);