import { DocumentTypes } from "types/document_type";
import useTenant from "@hooks/use_tenant_hook";
import createAxiosInstance from "@services/axios_instance_service";

export const useDocumentApi = () => {
  const tenant = useTenant();
  const axios = createAxiosInstance(tenant!);

  const fetchDocumentTypes = async (): Promise<DocumentTypes[]> => {
    const response = await axios.get("/supply/document-types/");
    return response.data;
  };

  return { fetchDocumentTypes };
};