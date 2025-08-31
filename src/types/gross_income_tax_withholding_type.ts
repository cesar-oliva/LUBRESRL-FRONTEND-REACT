import { WithholdingType } from "types/withholding_type";
import { SupplierType } from "types/supplier_type";
import { DocumentType } from "types/document_type";
import { ReceiptType } from "types/receipt_type";
import { LetterType } from "types/letter_type";

export interface GrossIncomeTaxWithholdingType {
  id?: number; 
  withholding_type: WithholdingTypes;
  number: string?; 
  issue_date: string; 
  document_type: DocumentTypes; 
  supplier: SupplierTypes; 
  tax: number; 
  receipt_type: ReceiptTypes;
  letter_type?: LetterTypes; 
  place_of_issue: number;  /**ver */
  number_receipt: number; 
  amount: number; 
  base_calculation: number; 
  total_tax: number; 
}