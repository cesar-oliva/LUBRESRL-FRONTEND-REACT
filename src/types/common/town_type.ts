import { CityType } from 'types/common/city_type';

export interface TownType {
  id: number;
  code: string;
  name: string;
  city: CityType;
}
