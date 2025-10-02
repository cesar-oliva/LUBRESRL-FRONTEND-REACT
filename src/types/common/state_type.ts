import { CountryType } from 'types/common/country_type';

export interface StateType {
  id: number;
  name: string;
  country: CountryType;
}
