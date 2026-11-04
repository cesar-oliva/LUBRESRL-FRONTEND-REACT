import { VacationSummaryType } from '@features/rrhh/types';
import createAxiosInstance from '@services/axios_instance_service';
import { fetchVacationSummaries } from './rrhh_api';

export const fetchVacationSummarysList = async (): Promise<
  VacationSummaryType[]
> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get<VacationSummaryType[] | { results: VacationSummaryType[] }>(
    '/rrhh/vacationSummary/',
  );
  return Array.isArray(response.data) ? response.data : response.data.results;
};

export const useVacationSummaryApi = () => {
  return {
    fetchVacationSummarysList,
    fetchVacationSummaries,
  };
};
