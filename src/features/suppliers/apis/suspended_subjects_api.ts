import { SuspendedSubjectType } from '@features/suppliers/types/suspended_subject_type';
import createAxiosInstance from '@services/axios_instance_service';

export const useSuspendedSubjectApi = () => {
  const axios = createAxiosInstance();

  const fetchSuspendedSubjectsList = async (): Promise<
    SuspendedSubjectType[]
  > => {
    const response = await axios.get<SuspendedSubjectType[]>(
      '/supply/suspended-subjects/'
    );
    return response.data;
  };

  return { fetchSuspendedSubjectsList };
};
