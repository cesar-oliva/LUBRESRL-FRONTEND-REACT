export interface PaymentType {
  id: number;
  document_number: string;
  razon_social: string;
  tax_condition: string;
  tax_payer: string;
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
