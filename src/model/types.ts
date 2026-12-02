    export type Currency = "BDT"| "USD"
    export type Paisa = number

    export interface Customer {
        name : string;
        phone: string;
        address : string;
    }

    export interface LineItem {
        id : number;
        productName : string;
        unitPrice : Paisa; 
        quantity : number;
    }

    export interface Invoice{
        invoiceNumber ? : string;
        issueDate : string; // ISO date
        currency : Currency;
        customer : Customer;
        items : LineItem[];
        amountPaid: number;
    }

    export interface InvoiceTotals {
        subtotal: Paisa;
        roundingAdjustment: Paisa;
        amountToPay: Paisa;
        due: Paisa;
}

