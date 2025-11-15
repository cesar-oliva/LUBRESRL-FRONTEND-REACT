import { FC } from 'react';
import { SelectInput, TextInput } from '@components/forms';
import { AddressType } from '@features/common/types/address_type'

type AddressFormProps = {
  newAddress: AddressType;
  setNewAddress: React.Dispatch<React.SetStateAction<AddressType>>;
  lists: any; 
  isFirstAddress: boolean;
};

const AddressForm: FC<AddressFormProps> = ({
  newAddress,
  setNewAddress,
  lists,
  isFirstAddress,
}) => {
  const handleChange = (field: string, value: string | number) => {
    setNewAddress((prev: any) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
  };

  return (
    <>
      <div className="row">
        <div className="col-md-2 pe-2 py-2">
          <SelectInput
            label="Tipo"
            name="street_type"
            value={newAddress.street_type?.id ?? ''}
            options={lists.streetOptions}
            getOptionValue={(d: any) => d.id}
            getOptionLabel={(d: any) => d.name}
            onChange={(sel: any) => handleChange('street_type', sel)}
            required={isFirstAddress}
          />
        </div>

        {newAddress.street_type?.id === 'ba' ? (
          <>
            <div className="col-md-4 pe-2">
              <TextInput
                label="Calle"
                name="street"
                value={newAddress.street ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('street', e.target.value)
                }
                required={isFirstAddress}
              />
            </div>
            <div className="col-md-3 pe-2">
              <TextInput
                label="Barrio"
                name="neighborhood"
                value={newAddress.neighborhood ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('neighborhood', e.target.value)
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Block"
                name="block"
                value={newAddress.block ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('block', e.target.value)
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Lote"
                name="lot"
                value={newAddress.lot ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('lot', e.target.value)
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Casa"
                name="house"
                value={newAddress.house ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('house', e.target.value)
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
                value={newAddress.street ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('street', e.target.value)
                }
                required={isFirstAddress}
              />
            </div>
            <div className="col-md-2 pe-2">
              <TextInput
                label="Número"
                name="number"
                value={newAddress.number ?? 0}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const onlyNums = e.target.value.replace(/\D/g, '');
                  const limited = onlyNums.slice(0, 11);
                  handleChange('number', limited);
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
                value={newAddress.floor ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('floor', e.target.value)
                }
              />
            </div>
            <div className="col-md-1 pe-2">
              <TextInput
                label="Dpto"
                name="apartment"
                value={newAddress.apartment ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleChange('apartment', e.target.value)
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
            value={newAddress.additional_reference ?? ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange('additional_reference', e.target.value)
            }
          />
        </div>
      </div>
    </>
  );
};

export default AddressForm;