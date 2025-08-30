import { CountryTypes } from "types/country_type";

export interface StateTypes {
  id: number;
  name: string;
  full_name : string;
  iso_id : string;
  iso_name : string;
  country: CountryTypes;
}
  
    