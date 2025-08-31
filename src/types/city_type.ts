import { StateType } from "types/state_type";

export interface CityTypes {
  id: number;
  name: string;
  full_name : string;
  category : string;
  centroid : CentroidTypes;
  state: StateTypes;
}
  
    