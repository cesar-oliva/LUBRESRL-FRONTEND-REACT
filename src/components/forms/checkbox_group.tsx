import { useState, useMemo } from 'react';

interface CheckboxGroupProps<T> {
  label: string;
  options: T[];
  selected: T[];
  onChange: (newSelection: T[]) => void;
  getOptionKey: (item: T) => string;
  getOptionLabel: (item: T) => string;
  error?: string | string[];
  required?: boolean;
}

export default function CheckboxGroup<T>({
  label,
  options,
  selected,
  onChange,
  getOptionKey,
  getOptionLabel,
  error,
  required = false,
}: CheckboxGroupProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');

  const toggle = (item: T) => {
    const exists = selected.find((i) => getOptionKey(i) === getOptionKey(item));
    if (exists) {
      onChange(selected.filter((i) => getOptionKey(i) !== getOptionKey(item)));
    } else {
      onChange([...selected, item]);
    }
  };

  const filteredOptions = useMemo(() => {
    const lower = searchTerm.toLowerCase();
    return options.filter((opt) =>
      getOptionLabel(opt).toLowerCase().includes(lower)
    );
  }, [options, searchTerm, getOptionLabel]);

  return (
    <div className="mb-3">
      <label>
        {label} {required && <span className="text-danger">*</span>}
      </label>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Buscar..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div
        className="border rounded p-2"
        style={{ maxHeight: 65, overflowY: 'auto' }}
      >
        {filteredOptions.map((opt) => {
          const key = getOptionKey(opt);
          const checked = selected.some((sel) => getOptionKey(sel) === key);
          return (
            <div key={key} className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id={key}
                checked={checked}
                onChange={() => toggle(opt)}
              />
              <label className="form-check-label" htmlFor={key}>
                {getOptionLabel(opt)}
              </label>
            </div>
          );
        })}
        {filteredOptions.length === 0 && (
          <div className="text-muted small">No hay opciones disponibles</div>
        )}
      </div>
      {error && (
        <div className="invalid-feedback d-block">
          {Array.isArray(error) ? error.join(', ') : error}
        </div>
      )}
    </div>
  );
}
