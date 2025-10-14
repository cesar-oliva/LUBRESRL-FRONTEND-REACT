import React, { useState, useEffect } from 'react';
import '@styles/modal_style.css';

// 🧩 Components
import BaseModal from '@components/modals/base_modal';
import { TextInput, FormErrorsDisplay, SelectInput } from '@components/forms';
import {
  SupplierRegimens,
  SupplierDocumentInfo,
  SupplierContactInfo,
  SupplierAddressForm,
} from '@features/suppliers/components';

// 🧠 Types
import { defaultSupplier } from '@features/suppliers/types/supplier_default_type';
import {
  SupplierType,
  SupplierPayload,
  SupplierAddressType,
} from '@features/suppliers/types';

import {
  DocumentType,
  IncomeTaxRegimenType,
  TaxConditionType,
  TaxPayerType,
} from 'types/supply';

// 🌐 API Hooks
import {
  useTaxConditionApi,
  useDocumentApi,
  useTaxRegimenApi,
  useTaxPayerApi,
} from '@apis';

// 🛠️ utils
import {
  buildSupplierPayload,
  buildRawAddress,
} from '@features/suppliers/utils';

// ----------------------
// Component
// ----------------------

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
  const [formData, setFormData] = useState<SupplierType>(initialData ?? defaultSupplier);
  const [lists, setLists] = useState({
    documents: [] as DocumentType[],
    taxConditions: [] as TaxConditionType[],
    taxRegimens: [] as IncomeTaxRegimenType[],
    taxPayers: [] as TaxPayerType[],
  });
  const [addresses, setAddresses] = useState<SupplierAddressType[]>([]); // Asegúrate de mantener las direcciones en este estado
  const [loading, setLoading] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string[] | Record<string, any>[]>>({});

  // ----------------------
  // Load API data
  // ----------------------

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const { fetchDocumentTypesList } = useDocumentApi();
        const { fetchTaxConditionsList } = useTaxConditionApi();
        const { fetchTaxRegimensList } = useTaxRegimenApi();
        const { fetchTaxPayersList } = useTaxPayerApi();
        const [
          documentsData,
          taxConditionsData,
          taxRegimensData,
          taxPayersData,
        ] = await Promise.all([
          fetchDocumentTypesList(),
          fetchTaxConditionsList(),
          fetchTaxRegimensList(),
          fetchTaxPayersList(),
        ]);

        setLists({
          documents: documentsData,
          taxConditions: taxConditionsData,
          taxPayers: taxPayersData,
          taxRegimens: taxRegimensData.map((tr) => ({
            code_regimen: tr.code_regimen,
            description: tr.description,
          })),
        });
      } catch (err: any) {
        alert('Error inesperado al cargar datos del formulario');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // ----------------------
  // Submit
  // ----------------------

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    if (!formData.regimens || formData.regimens.length === 0) {
      alert('Debe seleccionar al menos un Régimen');
      return;
    }


    const updatedFormData = { ...formData, addresses };

    try {
      const payload = buildSupplierPayload(updatedFormData); 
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

  // ----------------------
  // Add Address
  // ----------------------

useEffect(() => {
  if (initialData?.addresses && initialData.addresses.length > 0) {
    setAddresses(initialData.addresses);
  }
}, [initialData]);

const handleAddAddress = () => {
  const lastAddress = formData.addresses?.[formData.addresses.length - 1];
  const raw_address = buildRawAddress(lastAddress?.address ?? {});

  const newAddress: SupplierAddressType & { _uid: string; raw_address: string } = {
    address: lastAddress?.address ?? {}, 
    address_type: lastAddress?.address_type ?? { id: '', name: '' },
    is_primary: lastAddress?.is_primary ?? false,
    _uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    raw_address,
  };

  setAddresses((prev) => [...prev, newAddress]);

  setFormData((prev) => ({
    ...prev,
    addresses: [
      ...prev.addresses, 
      {
        address: { ...defaultSupplier.addresses[0].address },
        address_type: { id: '', name: '' },
        is_primary: false,
      },
    ],
  }));
};

  if (loading) return <p>Cargando datos del formulario...</p>;

  return (
    <BaseModal title={initialData ? 'Editar Proveedor' : 'Crear Proveedor'} onCancel={onCancel}>
      <FormErrorsDisplay formErrors={formErrors} />
      <form onSubmit={handleSubmit}>
        <div className="row">
          {/* Document */}
          <SupplierDocumentInfo
            formData={{
              document_type: formData.document_type,
              document_number: formData.document_number,
              tax_condition: formData.tax_condition,
            }}
            documents={lists.documents}
            taxConditions={lists.taxConditions}
            onChange={(newData) =>
              setFormData((prev) => ({ ...prev, ...newData }))
            }
          />
        </div>
        <div className="row">
          <div className="col-md-8">
            <TextInput
              label="Razón Social"
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div className="col-md-4 pe-2">
            <SelectInput
              label="Contribuyente"
              name="tax_payer"
              value={formData.tax_payer?.id ?? ''}
              options={lists.taxPayers} 
              getOptionValue={(d: TaxPayerType) => d.id} 
              getOptionLabel={(d: TaxPayerType) => d.name}  
              onChange={(sel) => setFormData({ ...formData, tax_payer: sel })} 
            />
          </div>
        </div>
        <hr />
        {/* Regimen */}
        <SupplierRegimens
          taxRegimens={lists.taxRegimens}
          selectedRegimens={formData.regimens}
          onChange={(items) => setFormData({ ...formData, regimens: items })}
        />
        <hr />
        {/* Address */}
        <div className="row">
          <SupplierAddressForm
            addresses={addresses} 
            setAddresses={setAddresses} 
            handleAddAddress={handleAddAddress}
          />
        </div>
        <hr />
        <div className="row">
          {/* Contact */}
          <SupplierContactInfo
            formData={{
              contact_person: formData.contact_person ?? '',
              phone: formData.phone ?? '',
              email: formData.email ?? '',
              website: formData.website ?? '',
            }}
            onChange={(newData) =>
              setFormData((prev) => ({ ...prev, ...newData }))
            }
          />
        </div>

        {/* Buttons */}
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
