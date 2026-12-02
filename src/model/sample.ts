import type { Invoice } from "./types";

// All money values are in taka (up to 2 decimals)
export const sampleInvoice: Invoice = {
  organization: {
    name: "Rahim Traders",
    details: "Shop 12, New Market, Dhaka\nPhone: 01711-000000",
    logo: null,
  },
  invoiceNumber: "INV-2026-001",
  issueDate: "2026-12-02",
  currency: "BDT",
  customer: {
    name: "Tanvir Ahmed",
    phone: "+8801712345678",
    address: "House 14, Road 7, Dhanmondi, Dhaka",
  },
  items: [
    { id: "item-1", productName: "Mechanical Keyboard", unitPrice: 100, quantity: 1 },
    { id: "item-2", productName: "USB-C Braided Cable", unitPrice: 10.5, quantity: 1 },
    { id: "item-3", productName: "Wireless Mouse", unitPrice: 12.75, quantity: 3 },
  ],
  amountPaid: 200,
};

