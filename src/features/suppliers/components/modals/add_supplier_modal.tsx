import React, { useState, useEffect } from 'react';
import BaseModal from '@components/modals/BaseModal';
import TextInput from '@components/forms/TextInput';
import SelectInput from '@components/forms/SelectInput';
import SelectInputAnidate from '@components/forms/SelectInputAnidate';
import CheckboxGroup from '@components/forms/CheckboxGroup';
import {
  DocumentType,
  TaxConditionType,
  TaxRegimenType,
  SupplierType,
  SupplierPayload,
  AddressType,
} from '@features/suppliers/types';
import { TownType } from 'types/town_type';
import { StreetOptionsType } from 'types/street_type';
import { AddressOptionsType } from 'types/address_type';
import {
  useTaxConditionApi,
  useDocumentApi,
  useTownApi,
  useTaxRegimenApi,
  useStreetTypeApi,
  useAddressTypeApi,
} from '@apis';
import '@styles/modal_style.css';
import { FaGalacticSenate } from 'react-icons/fa';

export interface SupplierFormProps {
  onSubmit: (data: SupplierPayload) => void;
  onCancel: () => void;
  onSuccess: (message: string) => void;
  initialData?: SupplierType;
}

export default function AddSupplierModal({
  onSubmit,
  onCancel,
  onSuccess,
  initialData,
}: SupplierFormProps) {
  const [formData, setFormData] = useState({
    document_type: { id: 0, name: '' },
    document_number: '',
    tax_condition: { id: 0, name: '' },
    name: '',
    regimens: [
    { code_regimen: '', descripcion: '' }
    ],
    state: 0,
    code: '',
    town: { id: 0, name: '' },
    street_type: { id: '', name: '' },
    street: '',
    number: '',
    floor: '',
    apartment: '',
    block: '',
    lot: '',
    house: '',
    neighborhood: '',
    additional_reference: '',
    address_type: { id: '', name: '' },
    is_principal: false,
    contact_person: '',
    phone: '',
    email: '',
    website: '',
    is_active: true,
  });

  const [towns, setTowns] = useState<TownType[]>([]);
  const [addressOptions, setAddressOptions] = useState<AddressOptionsType[]>(
    []
  );
  const [addresses, setAddresses] = useState<AddressType[]>([]); // domicilios cargados
  const [streetOptions, setStreetOptions] = useState<StreetOptionsType[]>([]);
  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);
  const [taxRegimens, setTaxRegimens] = useState<TaxRegimenType[]>([]);
  const [loading, setLoading] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});

  const buildSupplierPayload = (data: typeof formData): SupplierPayload => {
    const regimenCodes: string[] = data.regimens
      .map((r) => String(r.code_regimen))
      .filter((code) => code.length > 0);
    
    const normalizedAddresses = data.addresses.map((item) => {
      const addr = item.address || {};
        return {
          street_type: addr.street_type_detail
            ? {
                id: addr.street_type_detail.id,
                name: addr.street_type_detail.name,
              }
            : { id: '', name: '' },

          street: addr.street || '',
          number: addr.number || '',
          floor: addr.floor || '',
          apartment: addr.apartment || '',
          block: addr.block || '',
          lot: addr.lot || '',
          house: addr.house || '',
          neighborhood: addr.neighborhood || '',
          additional_reference: addr.additional_reference || '',

          address_type: item.address_type_detail
            ? {
                id: item.address_type_detail.id,
                name: item.address_type_detail.name,
              }
            : { id: '', name: '' },

          is_principal: item.is_primary || false,
        };
    });

    return {
      document_type: data.document_type.id,
      tax_condition: data.tax_condition.id,
      town: data.town.id,
      regimens_input: regimenCodes,
      document_number: data.document_number.trim(),
      name: data.name.trim(),
      addresses_input: normalizedAddresses,
      website: data.website ? data.website.trim() : null,
      phone: data.phone.trim(),
      email: data.email.trim(),
      contact_person: data.contact_person.trim(),
      updated_date: new Date().toISOString(),
      is_active: data.is_active,
    };
  };

  // ===== Inicializar datos en modo edición =====
const buildRawAddress = (address: any) => {
    if (!address) return '';

    const rawParts = [
      address.street_type_detail?.name, ,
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

 useEffect(() => {
  if (!initialData) return;

  setFormData((prev) => ({
    ...prev,
    document_type: initialData.document_type || { id: 0, name: '' },
    document_number: initialData.document_number || '',
    tax_condition: initialData.tax_condition || { id: 0, name: '' },
    name: initialData.name || '',
    regimens: initialData.regimens || [],
    state: initialData.addresses?.[0]?.address?.town_detail?.city?.state?.id || '',
    code: initialData.addresses?.[0]?.address?.town_detail?.code || '',
    town: initialData.addresses?.[0]?.address?.town_detail || { id: 0, name: '' },
    street_type: initialData.addresses?.[0]?.address?.street_type_detail || { id: 0, name: '' },
    street: initialData.addresses?.[0]?.address?.street || '',
    number: initialData.addresses?.[0]?.address?.number || '',
    floor: initialData.addresses?.[0]?.address?.floor || '',
    apartment: initialData.addresses?.[0]?.address?.apartment || '',
    block: initialData.addresses?.[0]?.address?.block || '',
    lot: initialData.addresses?.[0]?.address?.lot || '',
    house: initialData.addresses?.[0]?.address?.house || '',
    neighborhood: initialData.addresses?.[0]?.address?.neighborhood || '',
    additional_reference: initialData.addresses?.[0]?.address?.additional_reference || '',
    address_type: initialData.addresses?.[0]?.address_type_detail || { id: 0, name: '' },
    is_principal: initialData.addresses?.[0]?.is_primary ?? true,
    contact_person: initialData.contact_person || '',
    phone: initialData.phone || '',
    email: initialData.email || '',
    website: initialData.website || '',
    is_active: initialData.is_active ?? true,
  }));
  setAddresses(
    (initialData.addresses || []).map((addr) => ({
      ...addr,
      raw_address: buildRawAddress(addr.address),
      _uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, // UID único
    }))
  );
}, [initialData, taxRegimens]);


  // ===== Submit =====
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    if (!formData.regimens || formData.regimens.length === 0) {
      alert('Debe seleccionar al menos un Régimen');
      return;
    }

    try {
      const payload = buildSupplierPayload(formData);
      console.log('Payload a enviar:', payload);
      await onSubmit(payload);
      onSuccess(`Proveedor ${initialData ? 'actualizado' : 'agregado'} ✅`);
    } catch (err: any) {
      if (err.response?.data) {
        setFormErrors(err.response.data);
      } else {
        alert('Error inesperado al guardar el proveedor');
      }
    }
  };

  // ===== Carga inicial de datos =====
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const { fetchTownsList } = useTownApi();
        const { fetchDocumentTypesList } = useDocumentApi();
        const { fetchTaxConditionsList } = useTaxConditionApi();
        const { fetchTaxRegimensList } = useTaxRegimenApi();
        const { fetchStreetTypesList } = useStreetTypeApi();
        const { fetchAddressTypesList } = useAddressTypeApi();

        const [
          townsData,
          documentsData,
          taxConditionsData,
          taxRegimensData,
          streetTypesData,
          addressTypesData,
        ] = await Promise.all([
          fetchTownsList(),
          fetchDocumentTypesList(),
          fetchTaxConditionsList(),
          fetchTaxRegimensList(),
          fetchStreetTypesList(),
          fetchAddressTypesList(),
        ]);

        setStreetOptions(streetTypesData);
        setTowns(townsData);
        setDocuments(documentsData);
        setTaxConditions(taxConditionsData);
        setAddressOptions(addressTypesData);

        // Mapear regímenes al formato {id, name}
        setTaxRegimens(
          taxRegimensData.map((tr) => ({
            code_regimen: tr.code_regimen,
            description: tr.description,
          }))
        );
      } catch (err: any) {
        alert('Error inesperado al cargar datos del formulario');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // ===== Selects anidados =====
  const states = Array.from(
    new Map(
      towns
        .filter((t) => t.city.state)
        .map((t) => [t.city.state!.id, t.city.state!])
    ).values()
  );

  const filteredCodes = towns
    .filter((t) => t.city.state?.id === Number(formData.state))
    .map((t) => t.code)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .sort((a, b) => Number(a) - Number(b));

  const filteredTowns = towns.filter(
    (t) =>
      t.city.state?.id === Number(formData.state) && t.code === formData.code
  );

  const handleAddAddress = () => {
    if (!formData.street && !formData.neighborhood) {
      return; // al menos uno requerido
    }

    const rawParts = [
      formData.street_type_detail?.name,
      formData.street,
      formData.number ? `Nº ${address.number}` : '',
      formData.floor ? `Piso ${formData.floor}` : '',
      formData.apartment ? `Dpto ${formData.apartment}` : '',
      formData.neighborhood ? `Barrio ${formData.neighborhood}` : '',
      formData.block ? `Block ${formData.block}` : '',
      formData.lot ? `Lote ${formData.lot}` : '',
      formData.house ? `Casa ${formData.house}` : '',
      formData.additional_reference
        ? `Ref: ${formData.additional_reference}`
        : '',
    ];

    const raw = rawParts.filter(Boolean).join(' ').trim();

    const newAddress: AddressType & { _uid: string } = {
      ...formData,
      raw_address: raw,
      // uid simple y único
      _uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    };

    setAddresses((prev) => [...prev, newAddress]);

    // Reiniciar solo campos del domicilio (no sobreescribas todo formData si necesitás conservar otros campos)
    setFormData((prev) => ({
      ...prev,
      street: '',
      number: '',
      floor: '',
      apartment: '',
      block: '',
      lot: '',
      house: '',
      neighborhood: '',
      additional_reference: '',
      address_type: { id: '', name: '' },
      is_primary: false,
    }));
  };

  const handleDeleteAddress = (indexOrUid: number | string) => {
    // Si recibís index: lo eliminás por posición. Mejor eliminar por uid:
    if (typeof indexOrUid === 'string') {
      setAddresses((prev) => prev.filter((a: any) => a._uid !== indexOrUid));
    } else {
      setAddresses((prev) => prev.filter((_, i) => i !== indexOrUid));
    }
  };

  if (loading) return <p>Cargando datos del formulario...</p>;

  return (
    <BaseModal
      title={initialData ? 'Editar Proveedor' : 'Crear Proveedor'}
      onCancel={onCancel}
    >
      {Object.keys(formErrors).length > 0 && (
        <div className="alert alert-danger m-2">
          {Object.entries(formErrors).map(([field, messages]) => (
            <div key={field}>
              <strong>{field}:</strong> {messages.join(', ')}
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-3 pe-2">
            <SelectInput
              label="Tipo de Documento"
              name="document_type"
              value={formData.document_type?.id ?? ''}
              options={documents}
              getOptionValue={(d) => d.id}
              getOptionLabel={(d) => d.name}
              onChange={(sel) =>
                setFormData({ ...formData, document_type: sel })
              }
            />
          </div>

          <div className="col-md-3 pe-2">
            <TextInput
              label="Número"
              name="document_number"
              value={formData.document_number}
              onChange={(e) => {
                const onlyNums = e.target.value.replace(/\D/g, '');
                const limited = onlyNums.slice(0, 11);
                setFormData({ ...formData, document_number: limited });
              }}
              inputProps={{
                maxLength: 11,
                inputMode: 'numeric', // en móviles abre teclado numérico
                pattern: '[0-9]*',
              }}
            />
          </div>

          <div className="col-md-6 pe-2">
            <SelectInput
              label="Condición Tributaria"
              name="tax_condition"
              value={formData.tax_condition?.id ?? 0}
              options={taxConditions}
              getOptionValue={(d) => d.id}
              getOptionLabel={(d) => d.name}
              onChange={(sel) =>
                setFormData({ ...formData, tax_condition: sel })
              }
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <TextInput
              label="Razón Social"
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
        </div>
        <hr />
        {/* Regimen */}

        <CheckboxGroup
          label="Régimen"
          options={taxRegimens}
          selected={formData.regimens}
          getOptionKey={(r) => r.code_regimen}
          getOptionLabel={(r) => r.description}
          onChange={(items) => setFormData({ ...formData, regimens: items })}
        />
        <hr />
        <div className="row">
          {/* Estado */}
          <div className="col-md-4 pe-2">
            <SelectInputAnidate
              label="Estado"
              name="state_id"
              value={formData.state}
              options={states}
              getOptionLabel={(s) => s.name}
              getOptionValue={(s) => s.id}
              onChange={(selected) =>
                setFormData({
                  ...formData,
                  state: selected?.id ?? 0,
                  code: '',
                  town: { id: 0, name: '' },
                })
              }
            />
          </div>

          {/* Código */}
          <div className="col-md-4 pe-2">
            <SelectInputAnidate
              label="Código"
              name="code"
              value={formData.code}
              options={filteredCodes.map((code) => ({ id: code, name: code }))}
              getOptionLabel={(c) => c.name}
              getOptionValue={(c) => c.id}
              onChange={(selected) =>
                setFormData({
                  ...formData,
                  code: selected?.id || '',
                })
              }
              disabled={!formData.state}
            />
          </div>

          {/* Localidad */}
          <div className="col-md-4">
            <SelectInputAnidate
              label="Localidad"
              name="town"
              value={formData.town?.id ?? 0}
              options={filteredTowns}
              getOptionLabel={(t) => t.name}
              getOptionValue={(t) => t.id}
              onChange={(selected) => {
                if (selected) {
                  setFormData({
                    ...formData,
                    town: selected,
                  });
                }
              }}
              disabled={!formData.code}
            />
          </div>
        </div>
        {/* Domicilio */}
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
          {/* Aquí va la segunda fila en un fragmento condicional */}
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
                setFormData({
                  ...formData,
                  additional_reference: e.target.value,
                })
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
              onChange={(sel) =>
                setFormData({ ...formData, address_type: sel })
              }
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

        {/*tabla de domicilio*/}
        {addresses.length > 0 && (
          <table className="table mt-3">
            <thead>
              <tr>
                <th>Dirección completa</th>
                <th>Tipo</th>
                <th>Principal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {addresses.map((addr, idx) => (
                <tr key={addr._uid ?? idx}>
                  <td>{addr.raw_address}</td>
                  <td>{addr.address_type_detail?.name ?? '-'}</td>
                  <td>{addr.is_primary ? 'Sí' : 'No'}</td>
                  <td>
                    <button
                      type="button" // <- importante
                      className="btn btn-sm btn-outline-danger btn-icon"
                      onClick={(e) => {
                        e.stopPropagation(); // <- evita propagation si tenés click en la fila
                        // elimina por uid si existe
                        if (addr._uid) handleDeleteAddress(addr._uid);
                        else handleDeleteAddress(idx);
                      }}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <hr />
        <div className="row">
          <div className="col-md-4 pe-2">
            <TextInput
              label="Contacto"
              name="contact_person"
              value={formData.contact_person}
              onChange={(e) =>
                setFormData({ ...formData, contact_person: e.target.value })
              }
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
                setFormData({ ...formData, phone: limited });
              }}
              inputProps={{
                maxLength: 10,
                inputMode: 'numeric', // en móviles abre teclado numérico
                pattern: '[0-9]*',
              }}
            />
          </div>

          <div className="col-md-6">
            <TextInput
              label="Email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 pe-2">
            <TextInput
              label="Website"
              name="website"
              value={formData.website}
              onChange={(e) =>
                setFormData({ ...formData, website: e.target.value })
              }
            />
          </div>
        </div>

        {/* Botones */}
        <div className="modal-footer d-flex justify-content-between">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            style={{ flex: 1, marginRight: '0.5rem' }}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            {initialData ? 'Actualizar' : 'Guardar'}
          </button>
        </div>
      </form>
    </BaseModal>
  );
}
