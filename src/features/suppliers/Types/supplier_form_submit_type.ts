export interface SupplierFormSubmit {
  document_type: number;   
  document_number: string;
  tax_condition: number;  
  town: number;            
  tax_regimen: number;    
  name: string;
  street: string;
  number: string;
  website: string | null;
  phone: string;
  email: string;
  contact_person: string;
}