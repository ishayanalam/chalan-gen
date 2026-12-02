    export type Currency = "BDT"| "USD"
    export type Taka = number

    export interface Organizatio{
        name : string;
        address? : string;
        phoneNumber? : string; 
    }

    export interface Customer {
        name : string;
        phone: string;
        address : string;
    }

    export interface LineItem {
        id : number;
        productName : string;
        unitPrice : Taka; 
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
        subtotal: Taka;
        roundingAdjustment: Taka;
        amountToPay: Taka;
        due: Taka;
}
