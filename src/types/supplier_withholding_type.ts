import { SupplierType } from 'types/supplier_type';
import { WithholdingType } from 'types/withholding_type';

export interface SupplierWithholdingType {
  id: number;
  supplier: SupplierType;
  withholding: WithholdingType;
  applied_tax_rate: number;
  valid_until: Date;
}
