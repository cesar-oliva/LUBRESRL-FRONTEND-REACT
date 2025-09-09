import { SupplierType } from 'types/supplier_type';
import { ReceiptType } from './receipt_type';
import { LetterType } from './letter_type';

export interface PaymentType {
  id: number;
  supplier: SupplierType;
  issue_date: Date;
  voucher_number: string;
  receipt_type: ReceiptType;
  letter_type: LetterType;
  code_place_of_issue: number;
  amount: number;
  taxable_base: number;
  net_amount: number;
  payment_method: string;
  is_processed: boolean;
}
