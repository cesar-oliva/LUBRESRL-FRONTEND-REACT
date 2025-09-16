export interface PaymentPayload {
    id: number;
    supplier: number;
    issue_date: string;
    voucher_number: string;
    receipt_type: string;
    letter_type: string;
    code_place_of_issue: number;
    amount: number;
    taxable_base: number;
    net_amount: number;
    payment_method: string;
    is_processed: boolean;
  }
