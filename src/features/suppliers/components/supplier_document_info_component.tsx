import { TextInput, SelectInput } from '@components/forms';
import {
  DocumentType,
  SuspendedSubjectType,
  TaxConditionType,
  TaxPayerType,
} from '@features/suppliers/types';

type SupplierDocumentInfoProps = {
  formData: {
    document_type: DocumentType;
    document_number: string;
    tax_condition: TaxConditionType;
    suspended_subjects: SuspendedSubjectType;
    name: string;
    tax_payer: TaxPayerType;
  };
  documents: DocumentType[];
  taxConditions: TaxConditionType[];
  taxPayers: TaxPayerType[];
  suspendedSubjects: SuspendedSubjectType[];
  onChange: (newData: {
    document_type?: DocumentType;
    document_number?: string;
    tax_condition?: TaxConditionType;
    suspended_subjects?: SuspendedSubjectType;
    tax_payer?: TaxPayerType;
    name?: string;
  }) => void;
  formErrors?: Record<string, string[]>;
};

export default function SupplierDocumentInfo({
  formData,
  documents,
  taxConditions,
  taxPayers,
  suspendedSubjects,
  onChange,
  formErrors,
}: SupplierDocumentInfoProps) {
  return (
    <>
      <div className="row">
        <div className="col-md-3 pe-2">
          <SelectInput
            label="Tipo de Documento"
            name="document_type"
            value={formData.document_type?.id ?? 0}
            options={documents}
            getOptionValue={(d) => d.id}
            getOptionLabel={(d) => d.name}
            onChange={(sel) => onChange({ document_type: sel })}
            required
            error={formErrors?.document_type}
          />
        </div>

        <div className="col-md-3 pe-2">
          <TextInput
            label="Número"
            name="document_number"
            value={formData.document_number}
            onChange={(e) => {
              const onlyNums = e.target.value.replace(/\D/g, '');
              const limited = onlyNums.slice(0, 11);
              onChange({ document_number: limited });
            }}
            inputProps={{
              maxLength: 11,
              inputMode: 'numeric',
              pattern: '[0-9]*',
            }}
            error={formErrors?.document_number}
            required
          />
        </div>

        <div className="col-md-6 pe-2">
          <SelectInput
            label="Condición Tributaria"
            name="tax_condition"
            value={formData.tax_condition?.id ?? ''}
            options={taxConditions}
            getOptionValue={(d) => d.id}
            getOptionLabel={(d) => d.name}
            onChange={(sel) => onChange({ tax_condition: sel })}
            required
            error={formErrors?.tax_condition}
          />
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-md-6">
          <TextInput
            label="Razón Social"
            name="name"
            value={formData.name}
            error={formErrors?.name as string | string[]}
            onChange={(e) => onChange({ name: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3 pe-2">
          <SelectInput
            label="Contribuyente"
            name="tax_payer"
            value={formData.tax_payer?.id ?? 0}
            options={taxPayers}
            getOptionValue={(d: TaxPayerType) => d.id}
            getOptionLabel={(d: TaxPayerType) => d.name}
            onChange={(sel) => onChange({ tax_payer: sel })}
            required
            error={formErrors?.tax_payer as string | string[]}
          />
        </div>
        <div className="col-md-3 pe-2">
          <SelectInput
            label="Sujeto Suspendido"
            name="suspended_subjects"
            value={formData.suspended_subjects?.id ?? 0}
            options={suspendedSubjects}
            getOptionValue={(d: SuspendedSubjectType) => d.id}
            getOptionLabel={(d: SuspendedSubjectType) => d.name}
            onChange={(sel) => onChange({ suspended_subjects: sel })}
            required
            error={formErrors?.suspended_subjectss as string | string[]}
          />
        </div>
      </div>
    </>
  );
}
