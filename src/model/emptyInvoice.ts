import type { Invoice } from "./types";

// A function, not a constant, so the date is today's date
// at the moment it is called, not when the file was loaded.
export function createEmptyInvoice(): Invoice {
  return {
    organization: {
      name: "",
      details: "",
      logo: null,
    },
    issueDate: new Date().toLocaleDateString("en-CA"), // "YYYY-MM-DD" in local time
    currency: "BDT",
    customer: {
      name: "",
      phone: "",
      address: "",
    },
    items: [],
    amountPaid: 0,
  };
}