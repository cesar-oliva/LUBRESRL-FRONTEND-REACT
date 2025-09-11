import { TownType } from 'types/town_type';
import { TaxConditionType } from 'types/tax_condition_type';
import { DocumentType } from 'types/document_type';
import { WithholdingType } from 'types/withholding_type';
import { TaxRegimenType } from 'types/tax_regimen_type';

export interface SupplierFormValues {
  document_type: DocumentType 
  document_number: string;
  tax_condition: TaxConditionType
  town: number;  
  town_detail?: TownType;
  name: string;
  street: string;
  number: string;
  website: string | null;
  phone: string;
  email: string;
  contact_person: string;
  withholdings?: WithholdingType[];
  tax_regimen: TaxRegimenType;
  updated_date: string;
  is_active: boolean;
}
