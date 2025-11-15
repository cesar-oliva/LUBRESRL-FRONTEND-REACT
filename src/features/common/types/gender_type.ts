import { CountryType } from '@features/common/types/country_type';

export interface GenderType {
  id: number;
  name: string;
  country: CountryType;
}
