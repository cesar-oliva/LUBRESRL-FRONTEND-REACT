import { WithholdingType } from 'types/supply/withholding_type';
import { SupplierType } from 'types/supply/supplier_type';
import { DocumentType } from 'types/supply/document_type';
import { ReceiptType } from 'types/supply/receipt_type';
import { LetterType } from 'types/supply/letter_type';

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
