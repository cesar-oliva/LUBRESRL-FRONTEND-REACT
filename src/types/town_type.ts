import { CityType } from "types/city_type";

export interface TownType {
  id: number;
  code: string;
  name: string;
  city: CityType;
}

