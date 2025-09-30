export interface SupplierPayload {
  document_type: number;
  tax_condition: number;
  town: number;
  regimens_input: string[];
  withholdings_input: string[];
  document_number: string;
  name: string;
  addresses_input: string[],
  website: string | null;
  phone: string;
  email: string;
  contact_person: string;
  updated_date: string;
  is_active: boolean;
}
