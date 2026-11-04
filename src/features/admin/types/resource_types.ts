export type ResourceField = {
  key: string;
  label: string;
  type: string;
  required?: boolean;
  readOnly?: boolean;
  choices?: Array<{ value: string | number | boolean; display_name: string }>;
  maxLength?: number;
};

export type ResourceConfig = {
  key: string;
  label: string;
  endpoint: string;
  namespace: string;
  canCreate?: boolean;
  canUpdate?: boolean;
  canDelete?: boolean;
};

export type ResourceRecord = Record<string, unknown> & {
  id?: string | number;
  pk?: string | number;
  uuid?: string;
  document_number?: string | number;
};

export type ResourcePage = {
  records: ResourceRecord[];
  total: number;
};
