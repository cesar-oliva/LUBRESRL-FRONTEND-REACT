import { DocumentType } from '@features/suppliers/types/document_type';
import createAxiosInstance from '@services/axios_instance_service';

export const fetchDocumentTypesList = async () => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get('/supply/document-types/');
  return response.data;
};

export const createDocumentType = async (data: DocumentType) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.post('/supply/document-types/', data);
  return response.data;
};

export const useDocumentApi = () => {
  return {
    fetchDocumentTypesList,
    createDocumentType,
  };
};
