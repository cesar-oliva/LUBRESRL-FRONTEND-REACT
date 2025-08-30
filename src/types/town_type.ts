import { CityTypes } from "types/city_type";

export interface TownTypes {
  id: number;
  code: string;
  name: string;
  city: CityTypes;
}

