import { AddressType } from 'types/common/address_type';
import { AddressOptionsType } from 'types/common/address_options_type';

export interface AddressDetailType {
  id: number;
  address: AddressType;
  address_type: AddressOptionsType;
  is_primary: boolean;
}
