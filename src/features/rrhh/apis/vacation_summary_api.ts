import { VacationSummaryType } from '@features/rrhh/types';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchVacationSummarysList = async (): Promise<
  VacationSummaryType[]
> => {
  const axiosInstance = createAxiosInstance();
  // const response = await axiosInstance.get<VacationSummaryType[]>('/rrhh/vacationSummary/?period=2024');
  const response = await axiosInstance.get<VacationSummaryType[]>(
    '/rrhh/vacationSummary'
  );
  return response.data;
};

export const useVacationSummaryApi = () => {
  return {
    fetchVacationSummarysList,
  };
};
