import { WithholdingType } from '@features/suppliers/types/withholding_type';
import { IncomeTaxRegimenType } from '@features/suppliers/types/income_tax_regimen_type';
import { TaxExemptionType } from '@features/suppliers/types/tax_exemption_type';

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
