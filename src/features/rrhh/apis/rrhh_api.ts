import createAxiosInstance from '@services/axios_instance_service';
import type {
  ContractType,
  EmployeeType,
  VacationSummaryType,
  VacationTripType,
} from '@features/rrhh/types';

type Paginated<T> = { results: T[]; count: number };

const unwrapList = <T>(payload: T[] | Paginated<T>): T[] =>
  Array.isArray(payload) ? payload : payload.results;

const list = async <T>(path: string, params?: Record<string, unknown>) => {
  const response = await createAxiosInstance().get<T[] | Paginated<T>>(path, { params });
  return {
    results: unwrapList(response.data),
    total: Number(response.headers['x-total-count']) || (Array.isArray(response.data) ? response.data.length : response.data.count),
  };

  type VacationTripPayload = Omit<Partial<VacationTripType>, 'vacation_summary'> & {
    vacation_summary?: number;
  };
};

export const fetchEmployeesPage = (params: { limit: number; offset: number; search?: string }) =>
  list<EmployeeType>('/rrhh/employees/', params);

export const fetchEmployeeMetrics = async () => {
  const client = createAxiosInstance();
  const [active, gender] = await Promise.all([
    client.get<{ active_count: number }>('/rrhh/employees/active_count/'),
    client.get<Record<string, number>>('/rrhh/employees/gender_count/'),
  ]);
  return { active: active.data.active_count, byGender: gender.data };
};

export const fetchContractsPage = (params: { limit: number; offset: number; search?: string }) =>
  list<ContractType>('/rrhh/contracts/', params);

export const fetchContractMetrics = async () => {
  const client = createAxiosInstance();
  const [active, expired, status] = await Promise.all([
    client.get<ContractType[]>('/rrhh/contracts/active_contracts/'),
    client.get<ContractType[]>('/rrhh/contracts/expired/'),
    client.get<Record<string, number>>('/rrhh/contracts/count_by_status/'),
  ]);
  return {
    active: active.data.length,
    expired: expired.data.length,
    byStatus: status.data,
  };
};

export const fetchVacationSummaries = async (period?: string) => {
  const response = await createAxiosInstance().get<VacationSummaryType[] | Paginated<VacationSummaryType>>(
    '/rrhh/vacationSummary/',
    { params: period ? { period } : undefined },
  );
  return unwrapList(response.data);
};

export const fetchVacationTripsPage = (params: { limit: number; offset: number }) =>
  list<VacationTripType>('/rrhh/vacationTrips/', params);

export const createVacationTrip = async (payload: VacationTripPayload) =>
  (await createAxiosInstance().post<VacationTripType>('/rrhh/vacationTrips/', payload)).data;

export const updateVacationTrip = async (
  id: string | number,
  payload: VacationTripPayload,
) => (await createAxiosInstance().patch<VacationTripType>(`/rrhh/vacationTrips/${id}/`, payload)).data;

export const deleteVacationTrip = async (id: string | number) => {
  await createAxiosInstance().delete(`/rrhh/vacationTrips/${id}/`);
};
