export interface SupplierFormValues {
  document_type: { id: number; name: string };
  document_number: string;
  tax_condition: { id: number; name: string };
  town: { id: number; name: string };
  name: string;
  street: string;
  number: string | number;
  website: string | null;
  phone: string;
  email: string;
  contact_person: string;
  regimen: { id: number; name: string };
  is_exclusion: boolean;
  exclusion_deadline: string;
  exclusion_rate: number;
}
