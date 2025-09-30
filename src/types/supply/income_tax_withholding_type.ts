import { WithholdingType } from '@types/supply/withholding_type';
import { SupplierType } from 'types/supplier_type';
import { DocumentType } from '@types/supply/document_type';
import { ReceiptType } from '@types/supply/receipt_type';
//import { LetterType } from "types/letter_type";
import { TaxConditionType } from './tax_condition_type';

export interface IncomeTaxWithholdingType {
  id?: number;
  supplier: SupplierType;
  number: string;
  issueDate: string;
  document_type: DocumentType;
  receipt_type: ReceiptType;
  amount: number;
  base_calculation: number;
  total_tax: number;
  tax_code: number;
  regime_code: number;
  transaction_code: number;
  tax_condition: TaxConditionType;
  suspended_subjects: number;
  exclusion_percentage: number;
  expiration_date?: string;
  withholding_Type: WithholdingType;
  withholdeeDocumentNumber: string;
  originalCertificateNumber?: string;
}
