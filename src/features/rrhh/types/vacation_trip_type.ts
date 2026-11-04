import { 
    VacationSummaryType
} from '@features/rrhh/types'

export interface VacationTripType {
  id?: number;
  vacation_summary: VacationSummaryType;
  start_date: string;
  end_date: string;
  state: string;
}
