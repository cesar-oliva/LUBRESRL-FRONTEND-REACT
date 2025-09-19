export interface PaymentPayload {
  id?: number;
  supplier: string;
  issue_date: string;
  voucher_number: string;
  receipt_type: number;
  letter_type: string;
  place_of_issue: number;
  amount: number;
  taxable_base: number;
  payment_method: string;
}
