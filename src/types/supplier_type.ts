import { TownType } from "types/town_type";
import { TaxConditionType } from "types/tax_condition_type";

export interface SupplierType {
  id?: number;
  document_type: string
  cuit: string;
  tax_condition: TaxConditionType;
  name: string;
  street: string;
  number: string;
  town: TownType;
  website: string;
  contact_person: string;
  phone: string;
  email: string;
  date_updated: string;
  is_active: boolean;
}


