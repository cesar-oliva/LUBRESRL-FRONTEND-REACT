import { TownType } from '@features/common/types';
import { SelectInputAnidate } from '@components/forms';

type LocationSelectProps = {
  towns: TownType[];
  value: {
    state?: number | string;
    code?: string;
    town?: number;
  };
  onChange: (value: {
    state?: number | string;
    code?: string;
    town?: number;
  }) => void;
};

export default function Location({
  towns,
  value,
  onChange,
}: LocationSelectProps) {
  const states = Array.from(
    new Map(
      towns
        .filter((t) => t.city?.state)
        .map((t) => [t.city.state.id, t.city.state])
    ).values()
  );

  const filteredCodes = towns
    .filter((t) => t.city?.state?.id === Number(value.state))
    .map((t) => t.code)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .sort((a, b) => Number(a) - Number(b));

  const filteredTowns = towns.filter(
    (t) => t.city?.state?.id === Number(value.state) && t.code === value.code
  );

  return (
    <>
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
