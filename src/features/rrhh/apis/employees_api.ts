import createAxiosInstance from '@services/axios_instance_service';
import type { EmployeeType } from '@features/rrhh/types/employee_type';
import { fetchEmployeesPage } from './rrhh_api';

export const fetchEmployees = async (): Promise<EmployeeType[]> => {
  const axios = createAxiosInstance();
  const resp = await axios.get<EmployeeType[] | { results: EmployeeType[] }>('/rrhh/employees/');
  return Array.isArray(resp.data) ? resp.data : resp.data.results;
};

export { fetchEmployeesPage };
export default { fetchEmployees, fetchEmployeesPage };
