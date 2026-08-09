import createAxiosInstance from '@services/axios_instance_service';
import type { EmployeeType } from '@features/rrhh/types/employee_type';

export const fetchEmployees = async (): Promise<EmployeeType[]> => {
  const axios = createAxiosInstance();
  const resp = await axios.get('/rrhh/employees/');
  return resp.data;
};

export default { fetchEmployees };
