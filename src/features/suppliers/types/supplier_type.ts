export interface SupplierType {
  document_number: string;
  name: string;

  tax_condition: {
    id: number;
    name: string;
  };

  document_type: {
    id: number;
    name: string;
  };

  addresses: {
    address: {
      street: string | null;
      number: string | null;
      floor: string | null;
      apartment: string | null;
      block: string | null;
      lot: string | null;
      house: string | null;
      neighborhood: string | null;
      additional_reference: string | null;
      raw_address: string | null;

      street_options_detail: {
        id: string;
        name: string;
      };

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
    };

    address_options_detail: {
      id: string;
      name: string;
    };

    is_primary: boolean;
  }[];

  regimens: {
    code_regimen: string;
    description: string;
  }[];

  withholdings: {
    id: number;
    supplier: string;
    withholding: {
      tax_code: number;
      name: string;
      default_tax_rate: string;
    };
    income_tax_regimen: string | null;
    default_tax_rate: string;
    start_date: string;
    valid_until: string;
    tax_exemption: string | null;
  }[];

  contact_person: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  is_active: boolean;
}
