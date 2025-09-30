import { StreetOptionsType } from './street_options_type';

export interface AddressType {
  id: number;
  creation_date: string;
  updated_date: string;
  is_active: boolean;
  street_type: StreetOptionsType;
  street: string;
  number: string;
  floor: string;
  apartment: string;
  intersection: string;
  neighborhood: string;
  block: string;
  lot: string;
  house: string;
  additional_reference: string;
  raw_address: string;
  town: 1;
}
