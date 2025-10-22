import { DocumentType } from '@features/suppliers/types/document_type';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchDocumentTypesList = async (): Promise<DocumentType[]> => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get<DocumentType[]>('/supply/document-types/');
  return response.data;
};

export const useDocumentApi = () => {
  return {
    fetchDocumentTypesList,
  };
};
