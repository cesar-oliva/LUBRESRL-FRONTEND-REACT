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
  withholdings: {
    id: number;
    supplier: string;
    withholding: {
      tax_code: number;
      name: string;
      default_tax_rate: string;
    }

  income_tax_regimen: string;
  default_tax_rate: string;
  start_date: string;
  valid_until: string;
  }[];

  addresses:  {
 
    }[];
    tax: {
      id: number;
      creation_date: string;
      updated_date: string;
      default_tax_rate: string;
      start_date: string;
      valid_until: number

    }
    tax_detail:{
        id: number;
        default_tax_rate: string;
        start_date: string;
        valid_until: string;
        is_active: true;
        code_regimen: string;
        tax_code: string;
        tax_condition: number
        amount_not_subject: string;
        updated_date: string;
        name: string;
     };
  }[];
  addresses: {
    
  }[];
  regimens_detail: {
    code_regimen: string;
    description: string;
  }[];
  town_detail: {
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
