import { StreetOptionsType } from './street_options_type';
import { TownType } from './town_type';

export interface AddressType {
  street: string;
  number: string;
  floor: string;
  apartment: string;
  block: string;
  lot: string;
  house: string;
  neighborhood: string;
  additional_reference: string;
  raw_address: string;
  street_options_detail: StreetOptionsType;
  town_detail: TownType;
}
