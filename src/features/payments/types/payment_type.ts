export interface PaymentType {
  id: number;
  supplier: {document_number: string; name: string}
  issue_date: Date;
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
