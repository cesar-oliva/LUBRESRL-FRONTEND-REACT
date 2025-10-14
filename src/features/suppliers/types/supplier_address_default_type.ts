import { SupplierAddressType } from '@features/suppliers/types';

export const defaultSupplierAddress: SupplierAddressType = {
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
}

