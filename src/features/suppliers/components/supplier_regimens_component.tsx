import { IncomeTaxRegimenType } from '@features/suppliers/types/income_tax_regimen_type';
import { CheckboxGroup } from '@components/forms';

type SupplierRegimensProps = {
  taxRegimens: IncomeTaxRegimenType[];
  selectedRegimens: IncomeTaxRegimenType[];
  onChange: (items: IncomeTaxRegimenType[]) => void;
  formErrors?: Record<string, string[]>;
};

export default function SupplierRegimens({
  taxRegimens,
  selectedRegimens,
  onChange,
  formErrors,
}: SupplierRegimensProps) {
  return (
    <CheckboxGroup
      label="Régimen"
      options={taxRegimens}
      selected={selectedRegimens}
      getOptionKey={(r) => r.code_regimen}
      getOptionLabel={(r) => r.description}
      onChange={onChange}
      required
      error={formErrors?.regimens ?? []}
    />
  );
}
