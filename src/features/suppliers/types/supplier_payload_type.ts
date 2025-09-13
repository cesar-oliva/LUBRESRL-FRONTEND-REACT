export interface SupplierPayload {
  document_type: number;
  tax_condition: number;
  town: number;
  regimens: string[];
  document_number: string;
  name: string;
  street: string;
  number: number;
  website: string | null;
  phone: string;
  email: string;
  contact_person: string;
  updated_date: string;
  is_active: boolean;
}
