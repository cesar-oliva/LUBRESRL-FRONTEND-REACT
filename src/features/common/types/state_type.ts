import { CountryType } from '@features/common/types/country_type';

export interface StateType {
  id: number;
  name: string;
  country: CountryType;
}
