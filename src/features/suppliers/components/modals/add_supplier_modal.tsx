import React, { useState, useEffect } from 'react';
import BaseModal from '@components/modals/BaseModal';
import { TextInput } from '@components/forms';

import {
  SupplierType,
  SupplierPayload,
  SupplierAddressType,
} from '@features/suppliers/types';
import { TownType } from 'types/common/town_type';
import { StreetOptionsType, AddressOptionsType } from 'types/common';
import { DocumentType, TaxRegimenType, TaxConditionType } from 'types/supply';
import {
  SupplierLocation,
  SupplierRegimens,
  SupplierDocumentInfo,
  SupplierContactInfo,
  SupplierAddressForm,
} from '@features/suppliers/components';

import {
  useTaxConditionApi,
  useDocumentApi,
  useTownApi,
  useTaxRegimenApi,
  useStreetTypeApi,
  useAddressTypeApi,
} from '@apis';
import '@styles/modal_style.css';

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
    regimens: [{ code_regimen: '', description: '' }],
    addresses: [
      {
        address: {
          street: '',
          number: '',
          floor: '',
          apartment: '',
          block: '',
          lot: '',
          house: '',
          neighborhood: '',
          additional_reference: '',
          raw_address: '',
          street_options_detail: {
            id: '',
            name: '',
          },
          town_detail: {
            id: 0,
            code: '',
            name: '',
            city: {
              id: 0,
              name: '',
              state: {
                id: 0,
                name: '',
                country: {
                  id: 0,
                  name: '',
                },
              },
            },
          },
        },
        address_options_detail: {
          id: '',
          name: '',
        },
        is_primary: false,
      },
    ],
    state: 0,
    code: '',
    town: { id: 0, name: '' },
    // street_type: { id: '', name: '' },
    // street: '',
    // number: '',
    // floor: '',
    // apartment: '',
    // block: '',
    // lot: '',
    // house: '',
    // neighborhood: '',
    // additional_reference: '',
    // address_type: { id: '', name: '' },
    // is_principal: false,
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
  const [addresses, setAddresses] = useState<SupplierAddressType[]>([]);
  const [selectedAddressUid, setSelectedAddressUid] = useState<string | null>(
    null
  );
  const [streetOptions, setStreetOptions] = useState<StreetOptionsType[]>([]);
  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);
  const [taxRegimens, setTaxRegimens] = useState<TaxRegimenType[]>([]);
  const [loading, setLoading] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});

  const buildSupplierPayload = (data: typeof formData): SupplierPayload => {
    // Mapear a objetos completos en lugar de strings
    const regimenObjects: TaxRegimenType[] = data.regimens
      .filter((r) => r.code_regimen.length > 0)
      .map((r) => ({
        code_regimen: String(r.code_regimen),
        description: r.description || '',
      }));

    // Mapear addresses al tipo SupplierAddressType
    const normalizedAddresses: SupplierAddressType[] = data.addresses.map(
      (item) => ({
        address: {
          street: item.address?.street || '',
          number: item.address?.number || '',
          floor: item.address?.floor || '',
          apartment: item.address?.apartment || '',
          block: item.address?.block || '',
          lot: item.address?.lot || '',
          house: item.address?.house || '',
          neighborhood: item.address?.neighborhood || '',
          additional_reference: item.address?.additional_reference || '',
          raw_address: item.address?.raw_address || '',
          street_options_detail: item.address?.street_options_detail || {
            id: '',
            name: '',
          },
          town_detail: item.address?.town_detail || {
            id: 0,
            code: '',
            name: '',
            city: {
              id: 0,
              name: '',
              state: {
                id: 0,
                name: '',
                country: { id: 0, name: '' },
              },
            },
          },
        },
        address_options_detail: item.address_options_detail || {
          id: '',
          name: '',
        },
        is_primary: item.is_primary || false,
      })
    );

    return {
      document_type: data.document_type.id,
      tax_condition: data.tax_condition.id,
      regimens_input: regimenObjects.map((r) => r.code_regimen),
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
      address.street_type_detail?.name,
      ,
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

    // Normalizar addresses desde initialData
    const normalizedAddresses = (initialData.addresses || []).map((addr) => ({
      address: {
        street: addr.address?.street ?? '',
        number: addr.address?.number ?? '',
        floor: addr.address?.floor ?? '',
        apartment: addr.address?.apartment ?? '',
        block: addr.address?.block ?? '',
        lot: addr.address?.lot ?? '',
        house: addr.address?.house ?? '',
        neighborhood: addr.address?.neighborhood ?? '',
        additional_reference: addr.address?.additional_reference ?? '',
        raw_address: addr.address?.raw_address ?? '',
        street_options_detail: addr.address?.street_options_detail ?? {
          id: '',
          name: '',
        },
        town_detail: addr.address?.town_detail ?? {
          id: 0,
          code: '',
          name: '',
          city: {
            id: 0,
            name: '',
            state: {
              id: 0,
              name: '',
              country: { id: 0, name: '' },
            },
          },
        },
      },
      address_options_detail: addr.address_options_detail ?? {
        id: '',
        name: '',
      },
      is_primary: addr.is_primary ?? false,
    }));

    // Tomar primer address para los campos “flat”
    const firstAddr = normalizedAddresses[0]?.address || {};
    const firstType = normalizedAddresses[0]?.address_options_detail || {
      id: 0,
      name: '',
    };
    const firstIsPrimary = normalizedAddresses[0]?.is_primary ?? true;

    // Setear formData con initialData y defaults
    setFormData((prev) => ({
      ...prev,
      document_type: initialData.document_type ?? { id: 0, name: '' },
      document_number: initialData.document_number ?? '',
      tax_condition: initialData.tax_condition ?? { id: 0, name: '' },
      name: initialData.name ?? '',
      regimens: initialData.regimens ?? [],
      addresses: normalizedAddresses,
      state: firstAddr.town_detail?.city?.state?.id ?? '',
      code: firstAddr.town_detail?.code ?? '',
      town: firstAddr.town_detail ?? { id: 0, name: '' },
      street_type: firstAddr.street_options_detail ?? { id: 0, name: '' },
      street: firstAddr.street ?? '',
      number: firstAddr.number ?? '',
      floor: firstAddr.floor ?? '',
      apartment: firstAddr.apartment ?? '',
      block: firstAddr.block ?? '',
      lot: firstAddr.lot ?? '',
      house: firstAddr.house ?? '',
      neighborhood: firstAddr.neighborhood ?? '',
      additional_reference: firstAddr.additional_reference ?? '',
      address_type: firstType,
      is_principal: firstIsPrimary,
      contact_person: initialData.contact_person ?? '',
      phone: initialData.phone ?? '',
      email: initialData.email ?? '',
      website: initialData.website ?? '',
      is_active: initialData.is_active ?? true,
    }));

    // Setear estado separado de addresses con _uid y raw_address
    setAddresses(
      normalizedAddresses.map((addr) => ({
        ...addr,
        raw_address: buildRawAddress(addr.address),
        _uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        address_type_detail: addr.address_options_detail, // para mostrar en tabla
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

  const handleAddAddress = () => {
    // Construir raw_address
    const rawParts = [
      formData.street_type?.name,
      formData.street,
      formData.number ? `Nº ${formData.number}` : '',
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

    // Crear nueva dirección (formato SupplierAddressType)
    const newAddress: SupplierAddressType & {
      _uid: string;
      raw_address: string;
      address_type_detail?: AddressOptionsType;
    } = {
      address: {
        street: formData.street,
        number: formData.number,
        floor: formData.floor,
        apartment: formData.apartment,
        block: formData.block,
        lot: formData.lot,
        house: formData.house,
        neighborhood: formData.neighborhood,
        additional_reference: formData.additional_reference,
        raw_address: raw,
        street_options_detail: formData.street_type || { id: '', name: '' },
        town_detail: formData.town || {
          id: 0,
          code: '',
          name: '',
          city: {
            id: 0,
            name: '',
            state: { id: 0, name: '', country: { id: 0, name: '' } },
          },
        },
      },
      address_options_detail: formData.address_type || { id: '', name: '' },
      is_primary: formData.is_primary || false,
      _uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      raw_address: raw,
      address_type_detail: formData.address_type,
    };

    // 1. Agregar al estado `addresses` (para mostrar en tabla)
    setAddresses((prev) => [...prev, newAddress]);

    // 2. Agregar también a `formData.addresses` (para el payload)
    setFormData((prev) => ({
      ...prev,
      addresses: [...prev.addresses, newAddress],
      // Limpiar los campos de dirección después
      street: '',
      number: '',
      floor: '',
      apartment: '',
      block: '',
      lot: '',
      house: '',
      neighborhood: '',
      additional_reference: '',
      street_type: { id: '', name: '' },
      address_type: { id: '', name: '' },
      is_primary: false,
    }));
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
          {/* Document */}
          <SupplierDocumentInfo
            formData={{
              document_type: formData.document_type,
              document_number: formData.document_number,
              tax_condition: formData.tax_condition,
            }}
            documents={documents}
            taxConditions={taxConditions}
            onChange={(newData) =>
              setFormData((prev) => ({ ...prev, ...newData }))
            }
          />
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
        <SupplierRegimens
          taxRegimens={taxRegimens}
          selectedRegimens={formData.regimens}
          onChange={(items) => setFormData({ ...formData, regimens: items })}
        />
        <hr />
        <div className="row">
          {/* Town*/}
          <SupplierLocation
            towns={towns}
            value={{
              state: formData.state,
              code: formData.code,
              town: formData.town?.id,
            }}
            onChange={(val) =>
              setFormData((prev) => ({
                ...prev,
                state: val.state !== undefined ? Number(val.state) : prev.state,
                code: val.code ?? prev.code,
                town:
                  val.town !== undefined
                    ? towns.find((t) => t.id === val.town) || prev.town
                    : prev.town,
              }))
            }
          />
        </div>
        {/* Address */}
        <div className="row">
          <SupplierAddressForm
            formData={formData}
            setFormData={setFormData}
            streetOptions={streetOptions}
            addressOptions={addressOptions}
            handleAddAddress={handleAddAddress}
          />
        </div>
        <hr />
        <div className="row">
          {/*contact*/}
          <SupplierContactInfo
            formData={{
              contact_person: formData.contact_person,
              phone: formData.phone,
              email: formData.email,
              website: formData.website,
            }}
            onChange={(newData) =>
              setFormData((prev) => ({ ...prev, ...newData }))
            }
          />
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
