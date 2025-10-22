import { DocumentType } from '@features/suppliers/types/document_type';
import { TaxPayerType } from '@features/suppliers/types/tax_payer_type';
import { ReceiptType } from '@features/payments/types/receipt_type';
export interface PaymentType {
  id: number;
  document_type: DocumentType
  document_number: string;
  razon_social: string;
  tax_condition: string;
  tax_payer: TaxPayerType;
  issue_date: string;
  voucher_number: string;
  receipt_type: ReceiptType;
  letter_type: string;
  place_of_issue: number;
  amount: number;
  taxable_base: number;
  net_amount: number;
  payment_method: string;
  is_processed: boolean;
  is_active: boolean;
}
