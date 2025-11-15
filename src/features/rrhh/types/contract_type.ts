import { 
  EmployeeType, 
  TypeContractType, 
  EmployeeAgreementType, 
  SocialSecurityType  
} from '@features/rrhh/types'


export interface ContractType{
  employee: EmployeeType;
  type_contract : TypeContractType;
  employment_agreement: EmployeeAgreementType;
  social_security: SocialSecurityType;
  start_date: string;
  end_date: string;
  employee_name?: string | null;
  employee_cuit?: string | null;
}
