import { 
    VacationSummaryType
} from '@features/rrhh/types'

export interface VacationTripType{
  vacation_summary: VacationSummaryType;
  start_date: number;
  end_date : string;
  state: string;
}
