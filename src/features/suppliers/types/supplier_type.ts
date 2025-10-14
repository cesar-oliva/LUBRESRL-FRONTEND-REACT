import { SupplierAddressType } from '@features/suppliers/types/supplier_address_type';
import { SupplierWithholdingType } from '@features/suppliers/types/supplier_withholding_type';
import { TaxConditionType } from 'types/supply/tax_condition_type';
import { DocumentType } from 'types/supply/document_type';
import { IncomeTaxRegimenType } from 'types/supply/income_tax_regimen_type';
import { TaxPayerType } from 'types/supply/tax_payer_type';
import { SuspendedSubjectType } from 'types/supply/suspended_subject_type';

export interface SupplierType {
  document_number: string;
  name: string;
  tax_condition: TaxConditionType;
  tax_payer: TaxPayerType;
  document_type: DocumentType;
  suspended_subjects: SuspendedSubjectType;
  addresses: SupplierAddressType[];
  withholdings: SupplierWithholdingType[];
  regimens: IncomeTaxRegimenType[];
  contact_person: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  is_active: boolean;
  updated_date: string | null;
}
