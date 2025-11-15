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

   