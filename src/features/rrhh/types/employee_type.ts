export type EmployeeType = {
  id: number;
  first_name: string;
  last_name: string;
  document_number?: string | null;
  email?: string | null;
  phone?: string | null;
  active?: boolean;
};
import { 
  GenderType  
} from '@features/common/types'

export interface EmployeeType{
  cuil : string;
  dni: string;
  image: string;
  birth_date: Date;
  last_name: string;
  first_name: string;
  gender: GenderType;
  phone: string;
  email: string;
}

   