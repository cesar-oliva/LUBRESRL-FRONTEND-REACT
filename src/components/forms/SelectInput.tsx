interface SelectInputProps<T> {
  label: string;
  name: string;
  options: T[];
  value: number | string;
  getOptionValue: (option: T) => number | string;
  getOptionLabel: (option: T) => string;
  onChange: (value: T) => void;
}

export default function SelectInput<T>({
  label,
  name,
  options,
  value,
  getOptionValue,
  getOptionLabel,
  onChange,
}: SelectInputProps<T>) {
  return (
    <div className="mb-2">
      <label>{label}</label>
      <select
        name={name}
        className="form-select"
        value={value}
        onChange={(e) => {
          const selected = options.find(
            (opt) => getOptionValue(opt).toString() === e.target.value
          );
          if (selected) onChange(selected);
        }}
      >
        <option value="">Seleccione</option>
        {options.map((opt) => (
          <option key={getOptionValue(opt)} value={getOptionValue(opt)}>
            {getOptionLabel(opt)}
          </option>
        ))}
      </select>
    </div>
  );
}
