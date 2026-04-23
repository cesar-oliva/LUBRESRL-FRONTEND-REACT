import { SupplierAddressType } from './supplier_address_type';
import { SupplierWithholdingType } from './supplier_withholding_type';
import { TaxConditionType } from './tax_condition_type';
import { DocumentType } from './document_type';
import { IncomeTaxRegimenType } from './income_tax_regimen_type';
import { TaxPayerType } from './tax_payer_type';
import { SuspendedSubjectType } from './suspended_subject_type';

// export interface SupplierType {
//   document_number: string;
//   name: string;
//   tax_condition_choice: TaxConditionType;
//   tax_payer_choice: TaxPayerType;
//   document_type_choice: DocumentType;
//   suspended_subjects_choice: SuspendedSubjectType;
//   addresses_details: SupplierAddressType[];
//   withholdings: SupplierWithholdingType[];
//   regimens_details: IncomeTaxRegimenType[];
//   contact_person: string | null;
//   phone: string | null;
//   email: string | null;
//   website: string | null;
//   is_active: boolean;
//   updated_date: string | null;
// }

export interface SupplierType {
  document_number: string;
  name: string;
  tax_condition: string;
  tax_payer: string;
  is_active: boolean;
}