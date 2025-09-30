import { TaxRegimenType } from '../../features/suppliers/types/tax_regimen_type';
export interface WithholdingType {
  withholding: number;
  withholding_tax_code: number;
  withholding_name: string;
  applied_tax_rate: string;
  start_date: string;
  valid_until: string;
  is_exclusion: boolean;
  updated_date_: string;
  is_active: boolean;
  tax_regimen?: TaxRegimenType;
  code_regimen: number;
  description: string;
  exclusion_value: number;
}
