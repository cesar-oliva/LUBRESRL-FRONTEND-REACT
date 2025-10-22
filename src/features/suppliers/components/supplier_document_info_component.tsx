import { TextInput, SelectInput } from '@components/forms';
import { DocumentType, TaxConditionType } from '@features/suppliers/types';

type SupplierDocumentInfoProps = {
  formData: {
    document_type: DocumentType;
    document_number: string;
    tax_condition: TaxConditionType;
  };
  documents: DocumentType[];
  taxConditions: TaxConditionType[];
  onChange: (newData: {
    document_type?: DocumentType;
    document_number?: string;
    tax_condition?: TaxConditionType;
  }) => void;
  formErrors?: Record<string, string[]>;
};

export default function SupplierDocumentInfo({
  formData,
  documents,
  taxConditions,
  onChange,
  formErrors,
}: SupplierDocumentInfoProps) {
  return (
    <>
      <div className="col-md-3 pe-2 py-2">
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

      <div className="col-md-6 pe-2 py-2">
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
    </>
  );
}
