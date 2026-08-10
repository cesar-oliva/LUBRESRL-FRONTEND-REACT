import { GenderType } from '@features/common/types';

export interface EmployeeType {
  id: string;
  cuil: string;
  dni: string;
  image?: string | null;
  birth_date?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
  gender?: { description: string } | string | null;
  phone?: string | null;
  email?: string | null;
  is_active?: boolean;
}

   