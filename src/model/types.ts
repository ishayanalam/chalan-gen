export type Currency = "BDT"; // add more later if needed
export type Taka = number; // amount in taka, up to 2 decimals

export interface Organization {
  name: string;
  details: string; // address, phone, etc.
  logo: string | null; // data URL once uploaded
}

export interface Customer {
  name: string;
  phone: string;
  address: string;
}

export interface LineItem {
  id: string;
  productName: string;
  unitPrice: Taka;
  quantity: number; // can be fractional (2.5 kg)
}

export interface Invoice {
  organization: Organization;
  invoiceNumber?: string;
  issueDate: string; // ISO date, e.g. "2026-12-02"
  currency: Currency;
  customer: Customer;
  items: LineItem[];
  amountPaid: Taka;
}

export interface InvoiceTotals {
  subtotal: Taka;
  roundingAdjustment: Taka;
  amountToPay: Taka;
  due: Taka;
}
export interface InvoiceTotals {
  subtotal: Taka;
  roundingAdjustment: Taka;
  amountToPay: Taka;
  due: Taka; // never negative
  overpaid: Taka; // never negative, 0 unless the customer paid too much
}
