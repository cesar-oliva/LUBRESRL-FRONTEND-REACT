import { StateType } from "types/state_type";
import { CentroidType } from "types/centroid_type";

export interface CityType {
  id: number;
  name: string;
  full_name : string;
  category : string;
  centroid : CentroidType;
  state: StateType;
}
  
    