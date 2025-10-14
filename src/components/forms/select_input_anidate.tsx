interface SelectInputProps<T> {
  label: string;
  name: string;
  options: T[];
  value: number | string;
  getOptionValue: (option: T) => number | string;
  getOptionLabel: (option: T) => string;
  onChange: (selected: T | null) => void;
  disabled?: boolean;
}

export default function SelectInput<T>({
  label,
  name,
  options,
  value,
  getOptionValue,
  getOptionLabel,
  onChange,
  disabled,
}: SelectInputProps<T>) {
  return (
    <div className="mb-2">
      <label>{label}</label>
      <select
        name={name}
        className="form-select"
        value={value}
        onChange={(e) => {
          const selectedOption = options.find(
            (opt) => getOptionValue(opt).toString() === e.target.value
          );
          onChange(selectedOption || null);
        }}
        disabled={disabled}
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
