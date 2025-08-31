import { WithholdingType } from "types/withholding_type";
import { SupplierType } from "types/supplier_type";
import { DocumentType } from "types/document_type";
import { ReceiptType } from "types/receipt_type";
import { LetterType } from "types/letter_type";
import { TaxConditionType } from "types/tax_condition_type";

export interface IncomeTaxWithholdingType {
  id?: number;
  supplier: SupplierTypes; 
  number: string; 
  issueDate: string; 
  document_type: DocumentTypes; 
  receipt_type: ReceiptTypes; 
  amount: number; 
  base_calculation: number; 
  total_tax: number; 
  tax_code: number; 
  regime_code: number; 
  transaction_code: number; 
  tax_condition: TaxConditionTypes;
  suspended_subjects: number;
  exclusion_percentage: number; 
  expiration_date?: string;
  withholding_Type: WithholdingTypes; 
  withholdeeDocumentNumber: string; 
  originalCertificateNumber?: string; 
}

