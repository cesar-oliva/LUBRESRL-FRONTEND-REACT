import { 
  ContractType, 
  VacationTripType 
} from '@features/rrhh/types';

export interface VacationSummaryType {
  contract: ContractType;
  period : string;
  total_vacation_days: string;
  total_requested_days_aproved_value?: number | null;
  total_requested_days_pendding_value?: number | null;
  remaining_days_value?: number | null;
  trips?: VacationTripType[] | null;
}
