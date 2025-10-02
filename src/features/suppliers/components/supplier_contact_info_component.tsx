import React from 'react';
import { TextInput } from '@components/forms';

type SupplierContactInfoProps = {
  formData: {
    contact_person: string;
    phone: string;
    email: string;
    website: string;
  };
  onChange: (newData: {
    contact_person?: string;
    phone?: string;
    email?: string;
    website?: string;
  }) => void;
};

export default function SupplierContactInfo({
  formData,
  onChange,
}: SupplierContactInfoProps) {
  return (
    <>
      <div className="row">
        <div className="col-md-4 pe-2">
          <TextInput
            label="Contacto"
            name="contact_person"
            value={formData.contact_person}
            onChange={(e) => onChange({ contact_person: e.target.value })}
          />
        </div>

        <div className="col-md-2 pe-2">
          <TextInput
            label="Teléfono"
            name="phone"
            value={formData.phone}
            onChange={(e) => {
              const onlyNums = e.target.value.replace(/\D/g, '');
              const limited = onlyNums.slice(0, 11);
              onChange({ phone: limited });
            }}
            inputProps={{
              maxLength: 10,
              inputMode: 'numeric',
              pattern: '[0-9]*',
            }}
          />
        </div>

        <div className="col-md-6">
          <TextInput
            label="Email"
            name="email"
            value={formData.email}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </div>
      </div>

      <div className="row mt-2">
        <div className="col-md-12 pe-2">
          <TextInput
            label="Website"
            name="website"
            value={formData.website}
            onChange={(e) => onChange({ website: e.target.value })}
          />
        </div>
      </div>
    </>
  );
}
