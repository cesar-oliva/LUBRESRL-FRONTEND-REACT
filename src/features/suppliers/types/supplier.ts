export default interface SupplierTypes {
  id?: number;
  cuit: string;
  name: string;
  street: string;
  number: string;
  phone: string;
  email: string;
  website: string;
  contact_person: string;
  condition: string;
  date_updated: string;
  is_active: boolean;
}


export interface Message {
  tags: string;
  text: string;
}