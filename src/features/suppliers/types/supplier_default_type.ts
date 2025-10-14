import { SupplierType } from '@features/suppliers/types';

export const defaultSupplier: SupplierType = {
  document_number: '',
  name: '',
  tax_condition: { id: 0, name: '' },
  tax_payer: { id: '', name: '' },
  document_type: { id: 0, name: '' },
  suspended_subjects: { id: 0, name: '' },
  addresses: [
    {
      address: {
        id: 0,
        street: '',
        number: '',
        floor: '',
        apartment: '',
        block: '',
        lot: '',
        house: '',
        neighborhood: '',
        additional_reference: '',
        raw_address: '',
        street_type: { id: '', name: '' },
        town: {
          id: 0,
          code: '',
          name: '',
          city: {
            id: 0,
            name: '',
            state: {
              id: 0,
              name: '',
              country: { id: 0, name: '' },
            },
          },
        },
      },
      address_type: { id: '', name: '' },
      is_primary: false,
    },
  ],
  withholdings: [],
  regimens: [],
  contact_person: null,
  phone: null,
  email: null,
  website: null,
  is_active: true,
  updated_date: null,
};
