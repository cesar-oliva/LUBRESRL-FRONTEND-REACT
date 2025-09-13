import { SupplierType } from './supplier_type';
import { TaxRegimenType } from './tax_regimen_type';


export interface RegimenType {
  id?: number;
  supplier: SupplierType;
  tax_regimen: TaxRegimenType;
}
