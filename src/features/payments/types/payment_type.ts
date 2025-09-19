export interface PaymentType {
  id: number;
  document_type:{
    id: number;
    name: string;
  };
  document_number: string;
  razon_social: string;
  tax_condition: string;
  tax_payer: string;
  issue_date: string;
  voucher_number: string;
  receipt_type: {
    id: number;
    name: string;
  };
  letter_type: string;
  place_of_issue: number;
  amount: number;
  taxable_base: number;
  net_amount: number;
  payment_method: string;
  is_processed: boolean;
  is_active: boolean;
}
