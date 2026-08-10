import { 
    VacationSummaryType
} from '@features/rrhh/types'

export interface VacationTripType {
  vacation_summary: VacationSummaryType;
  start_date: string;
  end_date: string;
  state: string;
}
