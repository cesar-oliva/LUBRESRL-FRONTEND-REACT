import { DocumentType } from 'types/document_type';
import { TaxConditionType } from 'types/tax_condition_type';
import { TownType } from 'types/town_type';

export interface DocumentFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: DocumentType[];
}

export interface TaxConditionFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: TaxConditionType[];
}

export interface AddressFieldsProps {
  towns: TownType[];
  formData: any;
  setFormData: (data: any) => void;
}

export interface ContactFieldsProps {
  formData: any;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface SupplierFormData {
  document_type: string;
  document_number: string;
  tax_condition: string;
  name: string;
  street: string;
  number: string;
  state_id: string;
  code: string;
  town: TownType;
  website: string;
  contact_person: string;
  phone: string;
  email: string;
}
