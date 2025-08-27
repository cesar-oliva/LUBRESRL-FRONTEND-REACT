export interface Supplier {
  cuit: string;
  name: string;
  street: string;
  number: string;
  town: string;
  state: string;
  zip: string;
  tax: number;
  condition: string;
  date_updated: string;
}

export interface Message {
  tags: string;
  text: string;
}