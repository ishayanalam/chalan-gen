export type Currency = "BDT"| "USD"

export interface Customer {
    name : string;
    phone: string;
    address : string;
}

export interface LineItem {
    serial : number;
    productName : string;
    unitPrice : number;
    quantity : number;
}

export interface Invoice{
    invoiceNumber ? : number;
    issueDate : string; // ISO date
    currency : Currency;
    customer : Customer;
    items : LineItem[];
    amountPaid: number;
}

