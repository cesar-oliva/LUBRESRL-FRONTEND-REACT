import React from 'react';
import { TextInput } from '@components/forms'; // Asegúrate de importar correctamente TextInput si lo usas de otro componente

type SupplierNameInputProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const SupplierNameInput: React.FC<SupplierNameInputProps> = ({ value, onChange }) => {
  return (
    <div className="row">
      <div className="col-md-8">
        <TextInput
          label="Razón Social"
          name="name"
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default SupplierNameInput;