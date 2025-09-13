import { TownType } from 'types/town_type';
import { TaxConditionType } from 'types/tax_condition_type';
import { DocumentType } from './document_type';
import { WithholdingType } from './withholding_type';
import { TaxRegimenType } from './tax_regimen_type';

export interface SupplierType {
  document_type: DocumentType;
  document_number: string;
  tax_condition: TaxConditionType;
  name: string;
  street: string;
  number: number;
  town: TownType;
  town_detail?: TownType;
  website: string | null;
  contact_person: string;
  phone: string;
  email: string;
  updated_date?: string;
  is_active: boolean;
  withholdings?: WithholdingType[];
  regimens: TaxRegimenType[];
}
