import { SupplierAddressType} from './supplier_address_type';

export interface SupplierApiPayload {
  document_type: number;
  tax_condition: number;
  tax_payer: string;
  regimens: string[]
  document_number: string;
  name: string;
  addresses: SupplierAddressType[]
  website: string | null;
  phone: string;
  email: string;
  contact_person: string;
  updated_date: string;
  is_active: boolean;
  suspended_subjects: number;
}
