interface TextInputProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

export default function TextInput({
  label,
  name,
  value,
  onChange,
  type = 'text',
}: TextInputProps) {
  return (
    <div className="mb-2">
      <label>{label}</label>
      <input
        name={name}
        type={type}
        className="form-control"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
