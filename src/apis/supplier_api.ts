import { SupplierType } from 'types/supply/supplier_type';
import createAxiosInstance from '@services/axios_instance_service';

/** ─────────────────────────── CRUD Proveedores ─────────────────────────── */
export const fetchSuppliersList = async () => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get('/supply/suppliers/');
  return response.data;
};

export const createSupplier = async (data: Partial<SupplierType>) => {
  const axiosInstance = createAxiosInstance();
  try {
    const response = await axiosInstance.post('/supply/suppliers/', data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      console.error('Validation errors:', error.response.data);
      throw new Error(JSON.stringify(error.response.data));
    }
    throw error;
  }
};

export const updateSupplier = async (
  document_number: string,
  data: Partial<SupplierType>
) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.put(
    `/supply/suppliers/${document_number}/`,
    data
  );
  return response.data;
};

export const deleteSupplier = async (cuit: string) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.delete(`/supply/suppliers/${cuit}/`);
  return response.data;
};

/** ─────────────────────────── Upload Supplier File ─────────────────────────── */
export const uploadSupplierFile = async (
  file: File,
  onProgress?: (percent: number) => void
) => {
  const formData = new FormData();
  formData.append('supplierFile', file); // coincide con Django
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.post(
    '/supply/supplier-files/upload/',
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
};
/** ─────────────────────────── Search Supplier by cuil ─────────────────────────── */
export const getSupplierByDocumentNumber = async (document_number: string) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get(
    `/supply/suppliers/${document_number}/`
  );
  return response.data;
};

/** ─────────────────────────── Json Tax Groos Supplier ─────────────────────────── */
export const getSupplierJsonByCuit = async (cuit: string) => {
  const axiosInstance = createAxiosInstance();
  const response = await axiosInstance.get(
    `/supply/supplier-files/search-by-cuit/${cuit}/`
  );
  return response.data;
};
/** ─────────────────────────── Paginations ─────────────────────────── */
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
  const response = await axiosInstance.get('/supply/suppliers/', {
    params: {
      limit,
      offset,
      search,
      ordering,
    },
  });

  return {
    results: response.data.results,
    total: parseInt(response.headers['x-total-count'], 10),
  };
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
