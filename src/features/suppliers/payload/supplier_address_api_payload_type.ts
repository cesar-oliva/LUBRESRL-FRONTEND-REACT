import { AddressApiPayload } from '@features/common/payload';

export interface SupplierAddressApiPayload {
  address: AddressApiPayload;
  address_type: string;
  is_primary: boolean;
}
