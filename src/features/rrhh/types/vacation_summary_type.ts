import { 
  ContractType, 
  VacationTripType 
} from '@features/rrhh/types';

export interface VacationSummaryType {
  id?: number;
  contract: ContractType;
  period: string;
  total_vacation_days: number;
  total_requested_days_aproved_value?: number | null;
  total_requested_days_pendding_value?: number | null;
  remaining_days_value?: number | null;
  trips?: VacationTripType[] | null;
}
