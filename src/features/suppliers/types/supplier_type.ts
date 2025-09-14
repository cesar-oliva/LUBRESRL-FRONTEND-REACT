export interface SupplierType {
  document_number: string;
  tax_condition: {
    id: number;
    name: string;
  };
  document_type: {
    id: number;
    name: string;
  };
  withholdings: {}[];
  regimens_detail: {
    code_regimen: string;
    description: string;
  }[];
  town_details: {
    id: number;
    code: string;
    name: string;
    city: {
      id: number;
      name: string;
      state: {
        id: number;
        name: string;
        country: {
          id: number;
          name: string;
        };
      };
    };
  };
  name: string;
  street: string;
  number: number;
  website: string | null;
  phone: string;
  email: string;
  suspended_subjects: number;
  contact_person: string;
  updated_date: string;
  creation_date: string;
  is_active: boolean;
}
