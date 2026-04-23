import { SupplierType } from '@features/suppliers/types/supplier_type';
import createAxiosInstance from '@services/axios_instance_service';
import { MessageResponse } from '@features/common/types/message_response_type';
import { PaginatedResponse } from '@features/common/types/paginated_response_type';

/** ─────────────────────────── Utilidad global ─────────────────────────── */
const extractBackendErrorMessage = (error: any): string => {
  if (!error.response) return 'Error de red o servidor no disponible';

  const data = error.response.data;

  // Si backend envía un mensaje directo
  if (typeof data === 'string') return data;
  if (data.message) return data.message;
  if (data.detail) return data.detail;

  if (typeof data === 'object') {
    const messages = [];
    for (const key in data) 
{/** ─────────────────────────── Utilidad global ─────────────────────────── */
const extractBackendErrorMessage = (error: any): string => {
  if (!error.response) return 'Error de red o servidor no disponible';

  const data = error.response.data;

  // Si backend envía un mensaje directo
  if (typeof data === 'string') return data;
  if (data.message) return data.message;
  if (data.detail) return data.detail;

  // Si es un dict de errores de validación (DRF)
  if (typeof data === 'object') {
    const messages = [];
    for (const key in data) {
      const value = data[key];
      if (Array.isArray(value)) {
        messages.push(`${key}: ${value.join(', ')}`);
      } else {
        messages.push(`${key}: ${value}`);
      }
    }
    return messages.join(' | ');
  }

  return 'Error desconocido del servidor';
};
      const value = data[key];
      if (Array.isArray(value)) {
        messages.push(`${key}: ${value.join(', ')}`);
      } else {
        messages.push(`${key}: ${value}`);
      }
    }
    return messages.join(' | ');
  }

  return 'Error desconocido del servidor';
};

/** ─────────────────────────── CRUD Proveedores ─────────────────────────── */
export const fetchSuppliersList = async (): Promise<SupplierType[]> => {
  const axiosInstance = createAxiosInstance();

  const response = await axiosInstance.get<
    MessageResponse<PaginatedResponse<SupplierType>>
  >('/supply/suppliers/');

  console.log("FULL RESPONSE:", response);
  console.log("DATA:", response.data);
  console.log("INNER DATA:", response.data?.data);
  console.log("RESULTS:", response.data?.data?.results);

  return response.data.data.results;
};

export const createSupplier = async (
  data: SupplierType
): Promise<SupplierType> => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.post<SupplierType>('/supply/suppliers/', data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      throw new Error(extractBackendErrorMessage(error));
    }
    throw error;
  }
};

export const updateSupplier = async (
  document_number: string,
  data: SupplierType
): Promise<SupplierType> => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.put<SupplierType>(
      `/supply/suppliers/${document_number}/`,
      data
    );
    return response.data;
  } catch (error: any) {
    throw new Error(extractBackendErrorMessage(error));
  }
};

export const deleteSupplier = async (cuit: string) => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.delete(`/supply/suppliers/${cuit}/`);
    return response.data;
  } catch (error: any) {
    throw new Error(extractBackendErrorMessage(error));
  }
};

/** ─────────────────────────── Upload Supplier File ─────────────────────────── */
export const uploadSupplierFile = async (
  file: File,
  onProgress?: (percent: number) => void
) => {
  const formData = new FormData();
  formData.append('supplierFile', file);

  const axiosInstance = createAxiosInstance();

  try {
    const response = await axiosInstance.post(
      '/supply/supplier-files-upload/',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (event) => {
          if (!event.total) return;
          const percent = Math.round((event.loaded * 100) / event.total);
          if (onProgress) onProgress(percent);
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(extractBackendErrorMessage(error));
  }
};

/** ─────────────────────────── Search Supplier by CUIT ─────────────────────────── */
export const getSupplierByDocumentNumber = async (
  document_number: string
): Promise<SupplierType> => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.get<SupplierType>(
      `/supply/suppliers/${document_number}/`
    );
    return response.data;
  } catch (error: any) {
    throw new Error(extractBackendErrorMessage(error));
  }
};


/** ─────────────────────────── Json Tax Supplier ─────────────────────────── */
export const getSupplierJsonByCuit = async (cuit: string) => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.get(
      `/supply/supplier-files-query/search-by-cuit/${cuit}/`
    );
    return response.data;
  } catch (error: any) {
    throw new Error(extractBackendErrorMessage(error));
  }
};


/** ─────────────────────────── Paginations ─────────────────────────── */
// export const fetchPaginatedSuppliers = async ({
//   limit,
//   offset,
//   search,
//   ordering,
// }: {
//   limit: number;
//   offset: number;
//   search?: string;
//   ordering?: string;
// }) => {
//   const axiosInstance = createAxiosInstance();
//   try {
//     const response = await axiosInstance.get('/supply/suppliers/', {
//       params: { limit, offset, search, ordering },
//     });

//     return {
//       results: response.data.results,
//       total: parseInt(response.headers['x-total-count'], 10),
//     };
//   } catch (error: any) {
//     throw new Error(extractBackendErrorMessage(error));
//   }
// };

export const fetchPaginatedSuppliers = async ({
  limit,
  offset,
  search,
  ordering,
}: {
  limit: number;
  offset: number;
  search?: string;
  ordering?: string;
}) => {
  const axiosInstance = createAxiosInstance();

  try {
    const response = await axiosInstance.get<
      MessageResponse<PaginatedResponse<SupplierType>>
    >('/supply/suppliers/', {
      params: { limit, offset, search, ordering },
    });

    console.log("PAGINATED RESPONSE:", response.data);

    return {
      results: response.data.data.results,
      total: response.data.data.count,
    };
  } catch (error: any) {
    throw new Error(extractBackendErrorMessage(error));
  }
};

/** ─────────────────────────── Hook personalizado ─────────────────────────── */
export const useSupplierApi = () => {
  return {
    fetchSuppliersList,
    fetchPaginatedSuppliers,
    createSupplier,
    updateSupplier,
    deleteSupplier,
    uploadSupplierFile,
    getSupplierByDocumentNumber,
    getSupplierJsonByCuit,
  };
};
