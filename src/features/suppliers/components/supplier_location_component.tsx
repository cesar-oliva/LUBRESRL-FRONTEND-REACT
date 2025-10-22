import { TownType } from '@features/common/types';
import { SelectInputAnidate } from '@components/forms';

type LocationSelectProps = {
  towns: TownType[];
  value: {
    state?: number | string;
    code?: string;
    town?: number; // id de la localidad
  };
  onChange: (value: {
    state?: number | string;
    code?: string;
    town?: number;
  }) => void;
};

export default function SupplierLocation({
  towns,
  value,
  onChange,
}: LocationSelectProps) {
  // 1. Estados únicos
  const states = Array.from(
    new Map(
      towns
        .filter((t) => t.city?.state)
        .map((t) => [t.city.state.id, t.city.state])
    ).values()
  );

  // 2. Códigos filtrados por state
  const filteredCodes = towns
    .filter((t) => t.city?.state?.id === Number(value.state))
    .map((t) => t.code)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .sort((a, b) => Number(a) - Number(b));

  // 3. Localidades filtradas por state + code
  const filteredTowns = towns.filter(
    (t) => t.city?.state?.id === Number(value.state) && t.code === value.code
  );

  return (
    <>
      {/* Estado */}
      <div className="col-md-4 pe-2">
        <SelectInputAnidate
          label="Estado"
          name="state_id"
          value={value.state || ''}
          options={states}
          getOptionLabel={(s) => s.name}
          getOptionValue={(s) => s.id}
          onChange={(selected) => {
            if (selected) {
              onChange({
                ...value,
                state: selected.id,
                code: '',
                town: undefined,
              });
            }
          }}
          required
        />
      </div>
      {/* Código */}
      <div className="col-md-4 pe-2">
        <SelectInputAnidate
          label="Código"
          name="code"
          value={value.code || ''}
          options={filteredCodes.map((code) => ({ id: code, name: code }))}
          getOptionLabel={(c) => c.name}
          getOptionValue={(c) => c.id}
          onChange={(selected) => {
            if (selected)
              onChange({ ...value, code: selected.id, town: undefined });
          }}
          disabled={!value.state}
          required
        />
      </div>
      {/* Localidad */}
      <div className="col-md-4">
        <SelectInputAnidate
          label="Localidad"
          name="town"
          value={value.town || ''}
          options={filteredTowns}
          getOptionLabel={(t) => t.name}
          getOptionValue={(t) => t.id}
          onChange={(selected) => {
            if (selected) onChange({ ...value, town: selected.id });
          }}
          disabled={!value.code}
          required
        />
      </div>
    </>
  );
}
