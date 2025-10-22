import { WithholdingType } from '@features/suppliers/types/withholding_type';
import { SupplierType } from '@features/suppliers/types/supplier_type';
import { DocumentType } from '@features/suppliers/types/document_type';
import { ReceiptType } from '@features/suppliers/types/receipt_type';
import { LetterType } from '@features/suppliers/types/letter_type';

export interface GrossIncomeTaxWithholdingType {
  id?: number;
  withholding_type: WithholdingType;
  number: string;
  issue_date: string;
  document_type: DocumentType;
  supplier: SupplierType;
  tax: number;
  receipt_type: ReceiptType;
  letter_type?: LetterType;
  place_of_issue: number;
  number_receipt: number;
  amount: number;
  base_calculation: number;
  total_tax: number;
}
