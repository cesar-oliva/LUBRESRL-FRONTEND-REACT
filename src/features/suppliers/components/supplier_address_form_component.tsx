import React, { useState, useEffect } from 'react';

// 🧩 Components
import { TextInput, SelectInput } from '@components/forms';
import { SupplierAddressTable } from '@features/suppliers/components';
import Location from '@features/common/components/location_component';
import AddressForm from '@features/common/components/address_form_component';

// 🧠 Types
import {
  SupplierAddressType,
  defaultSupplierAddress,
} from '@features/suppliers/types/';
import {
  TownType,
  StreetOptionsType,
  AddressOptionsType,
} from '@features/common/types';

// 🌐 API Hooks
import {
  useTownApi,
  useStreetTypeApi,
  useAddressTypeApi,
} from '@features/common/apis';

type SupplierAddressFormProps = {
  addresses: SupplierAddressType[];
  setAddresses: React.Dispatch<React.SetStateAction<SupplierAddressType[]>>;
  handleAddAddress?: () => void;
  error?: string | string[];
};

export default function SupplierAddressForm({
  addresses,
  setAddresses,
  error,
}: SupplierAddressFormProps) {
  const [lists, setLists] = useState({
    towns: [] as TownType[],
    addressOptions: [] as AddressOptionsType[],
    streetOptions: [] as StreetOptionsType[],
  });

  const [loading, setLoading] = useState(true);
  const [newAddress, setNewAddress] = useState<SupplierAddressType>(
    defaultSupplierAddress
  );

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const { fetchTownsList } = useTownApi();
        const { fetchStreetTypesList } = useStreetTypeApi();
        const { fetchAddressTypesList } = useAddressTypeApi();

        const [townsData, streetTypesData, addressTypesData] =
          await Promise.all([
            fetchTownsList(),
            fetchStreetTypesList(),
            fetchAddressTypesList(),
          ]);

        setLists({
          towns: townsData,
          addressOptions: addressTypesData,
          streetOptions: streetTypesData,
        });
      } catch (err: any) {
        alert('Error inesperado al cargar datos del formulario');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (addresses.length > 0) {
      setNewAddress(addresses[0]); // Carga el primer address en el formulario
    } else {
      setNewAddress(defaultSupplierAddress); // Si no hay direcciones, limpia
    }
  }, [addresses]);

  const firstTownValue =
    addresses.length > 0
      ? {
          state: addresses[0].address?.town?.city?.state?.id,
          code: addresses[0].address?.town.code,
          town: addresses[0].address?.town,
        }
      : { state: '', code: '', town: undefined };

  const [selectedTown, setSelectedTown] = useState(firstTownValue);

  const buildRawAddress = (address: SupplierAddressType['address']) => {
    const rawParts = [
      address.street_type?.name,
      address.street,
      address.number ? `Nº ${address.number}` : '',
      address.floor ? `Piso ${address.floor}` : '',
      address.apartment ? `Dpto ${address.apartment}` : '',
      address.neighborhood ? `Barrio ${address.neighborhood}` : '',
      address.block ? `Block ${address.block}` : '',
      address.lot ? `Lote ${address.lot}` : '',
      address.house ? `Casa ${address.house}` : '',
      address.additional_reference
        ? `Ref: ${address.additional_reference}`
        : '',
    ];

    return rawParts.filter(Boolean).join(' ').trim();
  };

  const [localError, setLocalError] = useState<string>(''); // estado para errores de dirección

  const isFirstAddress = addresses.length === 0;
  const handleAdd = () => {
    // Validación de campos obligatorios
    const addrErrors: string[] = [];

    if (isFirstAddress) {
      if (!newAddress.address.street_type?.id)
        addrErrors.push('Tipo de calle obligatorio');
      if (!newAddress.address.street) addrErrors.push('Calle obligatoria');
      if (!newAddress.address_type?.id)
        addrErrors.push('Tipo de dirección obligatorio');
    }

    if (addrErrors.length > 0) {
      setLocalError(`Dirección inválida: ${addrErrors.join(', ')}`);
      return; // No agregar si hay errores
    }

    // Construir raw_address
    const raw_address = buildRawAddress(newAddress.address);
    const id = (newAddress.id || Date.now()).toString();

    const addressToAdd: SupplierAddressType = {
      ...newAddress,
      id,
      address: {
        ...newAddress.address,
        raw_address,
      },
    };

    // Agregar dirección y limpiar formulario
    setAddresses((prev) => [...prev, addressToAdd]);
    setNewAddress(defaultSupplierAddress);
    setLocalError(''); // Limpiar error si pasó la validación
  };

  // Timeout para que el error desaparezca después de 5 segundos
  useEffect(() => {
    if (!localError) return;
    const timer = setTimeout(() => setLocalError(''), 5000);
    return () => clearTimeout(timer);
  }, [localError]);

  if (loading) return <p>Cargando datos del formulario...</p>;

  return (
    <>
      <div className="row">
        {/* Town*/}
        <Location
          towns={lists.towns}
          value={{
            state: newAddress.state,
            code: newAddress.code,
            town: newAddress.town,
          }}
          onChange={(val) =>
            setNewAddress((prev) => ({
              ...prev,
              state: val.state !== undefined ? Number(val.state) : prev.state,
              code: val.code ?? prev.code,
              town: val.town !== undefined ? val.town : prev.town,
            }))
          }
        />
      </div>
      <div className="row">
        <div className="col-md-2 pe-2">
          <SelectInput
            label="Tipo"
            name="street_type"
            value={newAddress.address.street_type?.id ?? ''}
            options={lists.streetOptions}
            getOptionValue={(d) => d.id}
            getOptionLabel={(d) => d.name}
            onChange={(sel) =>
              setNewAddress((prev) => ({
                ...prev,
                address: { ...prev.address, street_type: sel },
              }))
            }
            required={isFirstAddress}
          />
        </div>

        {/* Fila condicional */}
        {newAddress.address.street_type?.id === 'ba' ? (
          <>
            <div className="col-md-4 pe-2">
              <TextInput
                label="Calle"
                name="street"
                value={newAddress.address.street ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, street: e.target.value },
                  }))
                }
                required={isFirstAddress}
              />
            </div>
            <div className="col-md-3 pe-2">
              <TextInput
                label="Barrio"
                name="neighborhood"
                value={newAddress.address.neighborhood ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, neighborhood: e.target.value },
                  }))
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Block"
                name="block"
                value={newAddress.address.block ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, block: e.target.value },
                  }))
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Lote"
                name="lot"
                value={newAddress.address.lot ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, lot: e.target.value },
                  }))
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Casa"
                name="house"
                value={newAddress.address.house ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, house: e.target.value },
                  }))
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
                value={newAddress.address.street ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, street: e.target.value },
                  }))
                }
                required={isFirstAddress}
              />
            </div>
            <div className="col-md-2 pe-2">
              <TextInput
                label="Número"
                name="number"
                value={newAddress.address.number ?? 0}
                onChange={(e) => {
                  const onlyNums = e.target.value.replace(/\D/g, '');
                  const limited = onlyNums.slice(0, 11);
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, number: limited },
                  }));
                }}
                inputProps={{
                  maxLength: 4,
                  inputMode: 'numeric',
                  pattern: '[0-9]*',
                }}
                required={isFirstAddress}
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Piso"
                name="floor"
                value={newAddress.address.floor ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, floor: e.target.value },
                  }))
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Dpto"
                name="apartment"
                value={newAddress.address.apartment ?? ''}
                onChange={(e) =>
                  setNewAddress((prev) => ({
                    ...prev,
                    address: { ...prev.address, apartment: e.target.value },
                  }))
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
            value={newAddress.address.additional_reference ?? ''}
            onChange={(e) =>
              setNewAddress((prev) => ({
                ...prev,
                address: {
                  ...prev.address,
                  additional_reference: e.target.value,
                },
              }))
            }
          />
        </div>
        <div className="col-md-4 pe-2">
          <SelectInput
            label="Tipo de Dirección"
            name="address_type"
            value={newAddress.address_type?.id ?? ''}
            options={lists.addressOptions}
            getOptionValue={(d) => d.id}
            getOptionLabel={(d) => d.name}
            onChange={(sel) =>
              setNewAddress((prev) => ({
                ...prev,
                address_type: sel,
              }))
            }
            required={isFirstAddress}
          />
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <div className="form-check mt-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="is_primary"
              checked={newAddress.is_primary ?? false}
              onChange={(e) =>
                setNewAddress((prev) => ({
                  ...prev,
                  is_primary: e.target.checked,
                }))
              }
              required={isFirstAddress}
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
            onClick={handleAdd}
          >
            <i className="fas fa-plus"></i>
          </button>
        </div>
      </div>
      {localError && (
        <div className="invalid-feedback d-block">{localError}</div>
      )}

      {error && (
        <div className="invalid-feedback d-block">
          {Array.isArray(error) ? error.join(', ') : error}
        </div>
      )}

      <SupplierAddressTable
        addresses={addresses}
        handleDeleteAddress={(idToDelete) => {
          setAddresses((prev) =>
            prev.filter((address) => address.id !== idToDelete)
          );
        }}
      />
    </>
  );
}
