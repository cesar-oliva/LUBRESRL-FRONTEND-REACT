import { WithholdingType } from 'types/supply/withholding_type';
import { IncomeTaxRegimenType } from 'types/supply/income_tax_regimen_type';


export interface SupplierWithholdingType {  
    id?: number;   
    withholding: WithholdingType;    
    income_tax_regimen: IncomeTaxRegimenType;
    default_tax_rate: string;
    start_date: string;
    valid_until: string;
    tax_exemption: string;
}
