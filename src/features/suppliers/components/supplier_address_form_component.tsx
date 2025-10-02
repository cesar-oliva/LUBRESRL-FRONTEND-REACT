import React from 'react';
import { TextInput, SelectInput } from '@components/forms';
import { SupplierAddressTable } from '@features/suppliers/components';
import { AddressType, OptionType } from 'types/common'; // ajusta tus tipos

type SupplierAddressFormProps = {
  formData: {
    street_type?: OptionType;
    street?: string;
    neighborhood?: string;
    block?: string;
    lot?: string;
    house?: string;
    number?: string;
    floor?: string;
    apartment?: string;
    additional_reference?: string;
    address_type?: OptionType;
    is_primary?: boolean;
    addresses: AddressType[];
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      street_type?: OptionType;
      street?: string;
      neighborhood?: string;
      block?: string;
      lot?: string;
      house?: string;
      number?: string;
      floor?: string;
      apartment?: string;
      additional_reference?: string;
      address_type?: OptionType;
      is_primary?: boolean;
      addresses: AddressType[];
    }>
  >;
  streetOptions: OptionType[];
  addressOptions: OptionType[];
  handleAddAddress: () => void;
};

export default function SupplierAddressForm({
  formData,
  setFormData,
  streetOptions,
  addressOptions,
  handleAddAddress,
}: SupplierAddressFormProps) {
  return (
    <>
      <div className="row">
        <div className="col-md-2 pe-2">
          <SelectInput
            label="Tipo"
            name="street_type"
            value={formData.street_type?.id ?? ''}
            options={streetOptions}
            getOptionValue={(d) => d.id}
            getOptionLabel={(d) => d.name}
            onChange={(sel) => setFormData({ ...formData, street_type: sel })}
          />
        </div>

        {/* Fila condicional */}
        {formData.street_type?.id === 'ba' ? (
          <>
            <div className="col-md-4 pe-2">
              <TextInput
                label="Calle"
                name="street"
                value={formData.street}
                onChange={(e) =>
                  setFormData({ ...formData, street: e.target.value })
                }
              />
            </div>
            <div className="col-md-3 pe-2">
              <TextInput
                label="Barrio"
                name="neighborhood"
                value={formData.neighborhood}
                onChange={(e) =>
                  setFormData({ ...formData, neighborhood: e.target.value })
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Block"
                name="block"
                value={formData.block}
                onChange={(e) =>
                  setFormData({ ...formData, block: e.target.value })
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Lote"
                name="lot"
                value={formData.lot}
                onChange={(e) =>
                  setFormData({ ...formData, lot: e.target.value })
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Casa"
                name="house"
                value={formData.house}
                onChange={(e) =>
                  setFormData({ ...formData, house: e.target.value })
                }
              />
            </div>
          </>
        ) : (
          <>
            <div className="col-md-6 pe-2">
              <TextInput
                label="Calle"
                name="street"
                value={formData.street}
                onChange={(e) =>
                  setFormData({ ...formData, street: e.target.value })
                }
              />
            </div>
            <div className="col-md-2 pe-2">
              <TextInput
                label="Número"
                name="number"
                value={formData.number}
                onChange={(e) => {
                  const onlyNums = e.target.value.replace(/\D/g, '');
                  const limited = onlyNums.slice(0, 11);
                  setFormData({ ...formData, number: limited });
                }}
                inputProps={{
                  maxLength: 4,
                  inputMode: 'numeric',
                  pattern: '[0-9]*',
                }}
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Piso"
                name="floor"
                value={formData.floor}
                onChange={(e) =>
                  setFormData({ ...formData, floor: e.target.value })
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Dpto"
                name="apartment"
                value={formData.apartment}
                onChange={(e) =>
                  setFormData({ ...formData, apartment: e.target.value })
                }
              />
            </div>
          </>
        )}
      </div>

      <div className="row mt-2">
        <div className="col-md-4 pe-2">
          <TextInput
            label="Referencia Adicional"
            name="additional_reference"
            value={formData.additional_reference}
            onChange={(e) =>
              setFormData({ ...formData, additional_reference: e.target.value })
            }
          />
        </div>
        <div className="col-md-4 pe-2">
          <SelectInput
            label="Tipo de Dirección"
            name="address_type"
            value={formData.address_type?.id ?? ''}
            options={addressOptions}
            getOptionValue={(d) => d.id}
            getOptionLabel={(d) => d.name}
            onChange={(sel) => setFormData({ ...formData, address_type: sel })}
          />
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <div className="form-check mt-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="is_primary"
              checked={formData.is_primary ?? false}
              onChange={(e) =>
                setFormData({ ...formData, is_primary: e.target.checked })
              }
            />
            <label className="form-check-label" htmlFor="is_primary">
              Principal
            </label>
          </div>
        </div>
        <div className="col-md-2 d-flex py-2 align-items-end">
          <button
            type="button"
            className="btn btn-sm btn-outline-success mt-2 btn-icon"
            onClick={handleAddAddress}
          >
            <i className="fas fa-plus"></i>
          </button>
        </div>
      </div>

      <SupplierAddressTable
        addresses={formData.addresses}
        handleDeleteAddress={(key) => {
          setFormData((prev) => ({
            ...prev,
            addresses: prev.addresses.filter(
              (_, idx) => _._uid !== key && idx !== key
            ),
          }));
        }}
      />
    </>
  );
}
