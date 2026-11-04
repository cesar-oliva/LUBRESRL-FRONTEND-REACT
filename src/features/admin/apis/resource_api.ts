import createAxiosInstance from '@services/axios_instance_service';
import type {
  ResourceConfig,
  ResourceField,
  ResourcePage,
  ResourceRecord,
} from '../types/resource_types';

type ApiResponse = {
  data?: unknown;
  results?: unknown;
  count?: number;
};

type ResourceOptions = {
  actions?: {
    POST?: Record<string, Record<string, unknown>>;
    PUT?: Record<string, Record<string, unknown>>;
    PATCH?: Record<string, Record<string, unknown>>;
  };
};

const unwrap = (payload: unknown): unknown => {
  if (
    payload &&
    typeof payload === 'object' &&
    'data' in payload &&
    Object.keys(payload).some((key) => key === 'success' || key === 'message')
  ) {
    return (payload as { data: unknown }).data;
  }
  return payload;
};

const endpointUrl = (config: ResourceConfig) =>
  `/${config.namespace}/${config.endpoint}/`;

const getRecords = (payload: unknown): ResourceRecord[] => {
  const unwrapped = unwrap(payload) as ApiResponse | unknown;
  if (Array.isArray(unwrapped)) return unwrapped as ResourceRecord[];
  if (unwrapped && typeof unwrapped === 'object' && 'results' in unwrapped) {
    return Array.isArray((unwrapped as ApiResponse).results)
      ? ((unwrapped as ApiResponse).results as ResourceRecord[])
      : [];
  }
  return unwrapped && typeof unwrapped === 'object'
    ? [unwrapped as ResourceRecord]
    : [];
};

const getId = (record: ResourceRecord): string | number | undefined =>
  record.id ?? record.pk ?? record.uuid ?? record.document_number;

const itemUrl = (config: ResourceConfig, record: ResourceRecord) => {
  const id = getId(record);
  if (id === undefined) {
    throw new Error('El recurso no tiene un identificador editable.');
  }
  return `${endpointUrl(config)}${encodeURIComponent(String(id))}/`;
};

export const listResources = async (
  config: ResourceConfig,
  params: { limit: number; offset: number; search?: string },
): Promise<ResourcePage> => {
  const response = await createAxiosInstance().get(endpointUrl(config), { params });
  const payload = unwrap(response.data) as ApiResponse | unknown;
  const records = getRecords(response.data);
  const total =
    payload && typeof payload === 'object' && 'count' in payload
      ? Number((payload as ApiResponse).count)
      : Number(response.headers['x-total-count']) || records.length;
  return { records, total };
};

export const getResourceOptions = async (
  config: ResourceConfig,
): Promise<ResourceField[]> => {
  const response = await createAxiosInstance().options(endpointUrl(config));
  const options = response.data as ResourceOptions;
  const fields = options.actions?.POST ?? options.actions?.PUT ?? options.actions?.PATCH ?? {};
  return Object.entries(fields).map(([key, metadata]) => ({
    key,
    label: String(metadata.label ?? key),
    type: String(metadata.type ?? 'string'),
    required: Boolean(metadata.required),
    readOnly: Boolean(metadata.read_only),
    choices: Array.isArray(metadata.choices) ? metadata.choices : undefined,
    maxLength: typeof metadata.max_length === 'number' ? metadata.max_length : undefined,
  }));
};

export const createResource = async (
  config: ResourceConfig,
  data: Record<string, unknown>,
) => {
  const response = await createAxiosInstance().post(endpointUrl(config), data);
  return unwrap(response.data);
};

export const updateResource = async (
  config: ResourceConfig,
  record: ResourceRecord,
  data: Record<string, unknown>,
) => {
  const response = await createAxiosInstance().patch(itemUrl(config, record), data);
  return unwrap(response.data);
};

export const deleteResource = async (config: ResourceConfig, record: ResourceRecord) => {
  await createAxiosInstance().delete(itemUrl(config, record));
};
