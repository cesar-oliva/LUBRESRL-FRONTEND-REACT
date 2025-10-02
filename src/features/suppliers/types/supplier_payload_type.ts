import { SupplierAddressType} from './supplier_address_type';
import { TaxRegimenType } from 'types/supply/tax_regimen_type';

export interface SupplierPayload {
  document_type: number;
  tax_condition: number;
  regimens_input: TaxRegimenType[];
  document_number: string;
  name: string;
  addresses_input: SupplierAddressType[]
  website: string | null;
  phone: string;
  email: string;
  contact_person: string;
  updated_date: string;
  is_active: boolean;
}
