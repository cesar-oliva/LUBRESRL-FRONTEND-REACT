import { WithholdingType } from 'types/supply/withholding_type';
import { IncomeTaxRegimenType } from 'types/supply/income_tax_regimen_type';
import { TaxExemptionType } from 'types/supply/tax_exemption_type';

export interface SupplierWithholdingType {  
    id?: number;   
    withholding: WithholdingType;    
    income_tax_regimen: IncomeTaxRegimenType;
    default_tax_rate: string;
    start_date: string;
    valid_until: string;
    tax_exemption: TaxExemptionType;
    amount_not_subject:number;
}
