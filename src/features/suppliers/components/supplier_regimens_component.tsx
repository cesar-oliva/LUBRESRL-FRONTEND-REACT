import { TaxRegimenType } from 'types/supply';
import { CheckboxGroup } from '@components/forms';

type SupplierRegimensProps = {
  taxRegimens: TaxRegimenType[];
  selectedRegimens: TaxRegimenType[];
  onChange: (items: TaxRegimenType[]) => void;
};

export default function SupplierRegimens({
  taxRegimens,
  selectedRegimens,
  onChange,
}: SupplierRegimensProps) {
  return (
    <CheckboxGroup
      label="Régimen"
      options={taxRegimens}
      selected={selectedRegimens}
      getOptionKey={(r) => r.code_regimen}
      getOptionLabel={(r) => r.description}
      onChange={onChange}
    />
  );
}
