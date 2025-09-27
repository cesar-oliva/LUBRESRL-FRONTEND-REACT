import React from 'react';

export interface TextInputProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  type?: string;
  disabled?: boolean;
}

export default function TextInput({
  label,
  name,
  value,
  onChange,
  onBlur,
  onFocus,
  onKeyDown,
  inputProps,
  type = 'text',
  disabled = false,
}: TextInputProps) {
  return (
    <div className="mb-2">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        className="form-control"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        disabled={disabled}
        {...inputProps} 
      />
    </div>
  );
}
