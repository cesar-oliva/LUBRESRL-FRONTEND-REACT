import { StateType } from 'types/common/state_type';

export interface CityType {
  id: number;
  name: string;
  // full_name?: string;
  // category?: string;
  state: StateType;
}
