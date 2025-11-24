import React, { useState, useEffect } from 'react';
import '@styles/modal_style.css';

// 🧩 Components
import BaseModal from '@components/modals/base_modal';
import { FormErrorsDisplay } from '@components/forms';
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
  SupplierApiPayload,
  SupplierAddressType,
  SuspendedSubjectType,
} from '@features/suppliers/types';

import { ErrorValue } from '@features/common/types/form_errors';
import {
  DocumentType,
  IncomeTaxRegimenType,
  TaxConditionType,
  TaxPayerType,
} from '@features/suppliers/types';

// 🌐 API Hooks
import {
  useTaxConditionApi,
  useDocumentApi,
  useTaxRegimenApi,
  useTaxPayerApi,
  useSuspendedSubjectApi,
} from '@features/suppliers/apis';

// 🛠️ utils
import {
  buildSupplierApiPayload,
  buildRawAddress,
} from '@features/suppliers/utils';

// ----------------------
// Component
// ----------------------

export interface SupplierFormProps {
  onSubmit: (data: SupplierApiPayload) => void;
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
  const [formData, setFormData] = useState<SupplierType>(
    initialData ?? defaultSupplier
  );
  const [lists, setLists] = useState({
    documents: [] as DocumentType[],
    taxConditions: [] as TaxConditionType[],
    taxRegimens: [] as IncomeTaxRegimenType[],
    taxPayers: [] as TaxPayerType[],
    suspendedSubjects: [] as SuspendedSubjectType[],
  });
  const [addresses_details, setAddresses] = useState<SupplierAddressType[]>([]); // Asegúrate de mantener las direcciones en este estado
  const [loading, setLoading] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, ErrorValue>>({});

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
        const { fetchSuspendedSubjectsList } = useSuspendedSubjectApi();
        const [
          documentsData,
          taxConditionsData,
          taxRegimensData,
          taxPayersData,
          suspendedSubjectsData,
        ] = await Promise.all([
          fetchDocumentTypesList(),
          fetchTaxConditionsList(),
          fetchTaxRegimensList(),
          fetchTaxPayersList(),
          fetchSuspendedSubjectsList(),
        ]);

        setLists({
          documents: documentsData,
          taxConditions: taxConditionsData,
          taxPayers: taxPayersData,
          suspendedSubjects: suspendedSubjectsData,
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

  const normalizeErrors = (
    errors: Record<string, any>
  ): Record<string, ErrorValue> => {
    const normalized: Record<string, ErrorValue> = {};

    Object.entries(errors).forEach(([key, val]) => {
      if (Array.isArray(val)) {
        normalized[key] = val; // puede ser string[] o Record<string, unknown>[]
      } else if (typeof val === 'object' && val !== null) {
        normalized[key] = val; // Record<string, unknown>
      } else {
        normalized[key] = String(val); // string
      }
    });

    return normalized;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string[]> = {};

    if (!addresses_details || addresses_details.length === 0) {
      errors.addresses = ['Debe agregar al menos una dirección'];
    }

    // Validación de campos obligatorios
    if (!formData.regimens_details || formData.regimens_details.length === 0) {
      errors.regimens = ['Debe seleccionar al menos un Régimen'];
    }

    if (!formData.name) {
      errors.name = ['La razón social es obligatoria'];
    }

    if (!formData.tax_payer_choice || !formData.tax_payer_choice.id) {
      errors.tax_payer = ['Debe ingresar tipo de contribuyente'];
    }

    if (!formData.document_type_choice || !formData.document_type_choice.id) {
      errors.document_type = ['Debe ingresar tipo de documento'];
    }

    if (!formData.tax_condition_choice || !formData.tax_condition_choice.id) {
      errors.tax_condition = ['Debe ingresar Condición Tributaria'];
    }

    if (
      !formData.suspended_subjects_choice ||
      !formData.suspended_subjects_choice.id
    ) {
      errors.suspended_subjects = ['Debe ingresar Sujeto Suspendido'];
    }

    if (!formData.document_number) {
      errors.document_number = ['Debe ingresar un número de documento'];
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return; // corta el submit
    }

    const updatedFormData = { ...formData, addresses_details };

    try {
      const payload = buildSupplierApiPayload(updatedFormData);
      console.log('Payload a enviar:', payload);
      await onSubmit(payload);
      onSuccess(`Proveedor ${initialData ? 'actualizado' : 'agregado'} ✅`);
    } catch (err: any) {
      console.error('Error al guardar proveedor:', err);

      // 💡 Manejo de errores normalizados
      if (err.details) {
        setFormErrors(normalizeErrors(err.details));
      }
    }
  };

  // ----------------------
  // Add Address
  // ----------------------

  useEffect(() => {
    if (
      initialData?.addresses_details &&
      initialData.addresses_details.length > 0
    ) {
      const parsedAddresses = initialData.addresses_details.map((addr) => ({
        ...addr,
        address: {
          ...addr.address,
          town: addr.address.town ?? null,
        },
      }));
      setAddresses(parsedAddresses);
      setFormData((prev) => ({
        ...prev,
        addresses: parsedAddresses,
      }));
    }
  }, [initialData]);

  const handleAddAddress = () => {
    const lastAddress =
      formData.addresses_details?.[formData.addresses_details.length - 1];
    const raw_address = buildRawAddress(lastAddress?.address ?? {});

    const newAddress: SupplierAddressType & {
      _uid: string;
      raw_address: string;
    } = {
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
        ...prev.addresses_details,
        {
          address: { ...defaultSupplier.addresses_details[0].address },
          address_type: { id: '', name: '' },
          is_primary: false,
        },
      ],
    }));
  };

  // ----------------------
  // Timeout para ocultar errores automáticamente
  // ----------------------

  useEffect(() => {
    if (Object.keys(formErrors).length === 0) return;

    const timer = setTimeout(() => {
      setFormErrors({});
    }, 5000); // 5000 ms = 5 segundos

    return () => clearTimeout(timer); // limpieza al desmontar o cambiar formErrors
  }, [formErrors]);

  const normalizeFormErrorsForDocumentInfo = (
    errors: Record<string, string[] | Record<string, any>[]>
  ): Record<string, string[]> => {
    const normalized: Record<string, string[]> = {};
    for (const key in errors) {
      const value = errors[key];
      if (Array.isArray(value)) {
        normalized[key] = value.map((v) =>
          typeof v === 'string' ? v : Object.values(v).flat().join(', ')
        );
      }
    }
    return normalized;
  };

  if (loading) return <p>Cargando datos del formulario...</p>;

  return (
    <BaseModal
      title={initialData ? 'Editar Proveedor' : 'Crear Proveedor'}
      onCancel={onCancel}
    >
      <FormErrorsDisplay formErrors={formErrors} />

      <form onSubmit={handleSubmit}>
        <div className="row">
          {/* Document */}
          <SupplierDocumentInfo
            formData={{
              document_type: formData.document_type_choice,
              document_number: formData.document_number,
              tax_condition: formData.tax_condition_choice,
              suspended_subjects: formData.suspended_subjects_choice,
              name: formData.name,
              tax_payer: formData.tax_payer_choice,
            }}
            documents={lists.documents}
            taxConditions={lists.taxConditions}
            taxPayers={lists.taxPayers}
            suspendedSubjects={lists.suspendedSubjects}
            onChange={(newData) =>
              setFormData((prev) => ({
                ...prev,
                document_type_choice:
                  newData.document_type ?? prev.document_type_choice,
                document_number:
                  newData.document_number ?? prev.document_number,
                tax_condition_choice:
                  newData.tax_condition ?? prev.tax_condition_choice,
                suspended_subjects_choice:
                  newData.suspended_subjects ?? prev.suspended_subjects_choice,
                name: newData.name ?? prev.name,
                tax_payer_choice: newData.tax_payer ?? prev.tax_payer_choice,
              }))
            }
            formErrors={normalizeFormErrorsForDocumentInfo(formErrors)}
          />
        </div>

        {/* Regimen */}
        <SupplierRegimens
          taxRegimens={lists.taxRegimens}
          selectedRegimens={formData.regimens_details}
          onChange={(items) =>
            setFormData({ ...formData, regimens_details: items })
          }
        />

        {/* Address */}
        <div className="row">
          <SupplierAddressForm
            addresses={addresses_details}
            setAddresses={setAddresses}
            handleAddAddress={handleAddAddress}
            error={formErrors?.addresses as string[]}
          />
        </div>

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
