import { TextInput, SelectInput } from '@components/forms';
import { DocumentType, TaxConditionType } from 'types/supply';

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
};

export default function SupplierDocumentInfo({
  formData,
  documents,
  taxConditions,
  onChange,
}: SupplierDocumentInfoProps) {
  return (
    <>
      <div className="col-md-3 pe-2">
        <SelectInput
          label="Tipo de Documento"
          name="document_type"
          value={formData.document_type?.id ?? ''}
          options={documents}
          getOptionValue={(d) => d.id}
          getOptionLabel={(d) => d.name}
          onChange={(sel) => onChange({ document_type: sel })}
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
        />
      </div>

      <div className="col-md-6 pe-2">
        <SelectInput
          label="Condición Tributaria"
          name="tax_condition"
          value={formData.tax_condition?.id ?? 0}
          options={taxConditions}
          getOptionValue={(d) => d.id}
          getOptionLabel={(d) => d.name}
          onChange={(sel) => onChange({ tax_condition: sel })}
        />
      </div>
    </>
  );
}
