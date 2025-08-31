import { TownTypes } from "types/town_type";
import { TaxConditionTypes } from "types/tax_condition_type";

export interface SupplierType {
  id?: number;
  document_type: string
  cuit: string;
  tax_condition: TaxConditionTypes;
  name: string;
  street: string;
  number: string;
  town: TownTypes;
  website: string;
  contact_person: string;
  phone: string;
  email: string;
  date_updated: string;
  is_active: boolean;
}


