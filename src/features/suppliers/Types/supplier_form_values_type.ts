import { TownType } from 'types/town_type';
import { WithholdingType } from 'types/withholding_type';

export interface SupplierFormValues {
  document_type: { id: number; name: string };
  document_number: string;
  tax_condition: { id: number; name: string };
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
  tax_regimen: { id: number; description: string };
  updated_date: string;
  is_active: boolean;
}
