import React, { useState, useEffect } from 'react';
import type { TownType } from 'types/town_type';
import type { DocumentType } from 'types/document_type';
import type { TaxConditionType } from 'types/tax_condition_type';
import { useTaxConditionApi } from '@apis/tax_condition_api';
import { useDocumentApi } from '@apis/document_type_api';
import { useSupplierApi } from '@apis/supplier_api';
import { useTownApi } from '@apis/town_api';

import { DocumentField } from './DocumentField';
import { TaxConditionField } from './TaxConditionField';
import { AddressFields } from './AddressFields';
import { ContactFields } from './ContactFields';
import type { SupplierFormData, SupplierFormProps } from './types';

export default function SupplierModal({
  onSubmit,
  onCancel,
  onSuccess,
  initialData,
}: SupplierFormProps) {
  const { fetchTownList } = useTownApi();
  const { fetchDocumentTypes } = useDocumentApi();
  const { createSupplier } = useSupplierApi();
  const { fetchTaxConditions } = useTaxConditionApi();

  // Estados generales
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Datos externos
  const [towns, setTowns] = useState<TownType[]>([]);
  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);
  const [errorTowns, setErrorTowns] = useState<string | null>(null);
  const [errorDocuments, setErrorDocuments] = useState<string | null>(null);
  const [errorTaxCond, setErrorTaxCond] = useState<string | null>(null);

  // BlankTown para evitar null
  const blankTown: TownType = {
    id: 0,
    code: '',
    name: '',
    city: {
      id: 0,
      name: '',
      full_name: '',
      category: '',
      centroid: { id: 0, latitude: '', longitude: '' },
      state: {
        id: 0,
        name: '',
        full_name: '',
        iso_id: '',
        iso_name: '',
        country: { id: 0, name: '' },
      },
    },
  };

  // formData tipado
  const [formData, setFormData] = useState<SupplierFormData>({
    document_type: initialData?.document_type?.toString() || '',
    document_number: initialData?.document_number || '',
    tax_condition: initialData?.tax_condition?.toString() || '',
    name: initialData?.name || '',
    street: initialData?.street || '',
    number: initialData?.number?.toString() || '',
    state_id: initialData?.town?.city.state.id?.toString() || '',
    code: initialData?.town?.code || '',
    town: initialData?.town || blankTown,
    website: initialData?.website || '',
    contact_person: initialData?.contact_person || '',
    phone: initialData?.phone || '',
    email: initialData?.email || '',
  });

  // Carga de datos externos
  useEffect(() => {
    fetchTownList()
      .then(setTowns)
      .catch((err) =>
        setErrorTowns(err.message || 'Error al cargar localidades')
      );

    fetchDocumentTypes()
      .then(setDocuments)
      .catch((err) =>
        setErrorDocuments(err.message || 'Error al cargar documentos')
      );

    fetchTaxConditions()
      .then(setTaxConditions)
      .catch((err) =>
        setErrorTaxCond(
          err.message || 'Error al cargar condiciones tributarias'
        )
      );
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev: SupplierFormData) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const payload = {
        ...formData,
        number: formData.number ? parseInt(formData.number) : null,
        town: formData.town?.id > 0 ? formData.town.id : null,
        tax_condition: formData.tax_condition
          ? parseInt(formData.tax_condition)
          : null,
        document_type: formData.document_type
          ? parseInt(formData.document_type)
          : null,
      };

      await createSupplier(payload);
      onSuccess('Proveedor creado con éxito');
      onCancel();
    } catch (err: any) {
      setMessage(err?.message || 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData((prev) => ({ ...prev, town: blankTown }));
    onCancel();
  };

  // Renderizar mensajes de error de carga
  if (errorTowns) return <p>Error: {errorTowns}</p>;
  if (errorDocuments) return <p>Error: {errorDocuments}</p>;
  if (errorTaxCond) return <p>Error: {errorTaxCond}</p>;

  return (
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Crear Proveedor</h5>
        </div>
        {message && <div className="alert alert-info mt-2">{message}</div>}
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <DocumentField
                value={formData.document_type}
                onChange={handleChange}
                options={documents}
              />
              <div className="col-md-3 pe-2">
                <label>Document Number</label>
                <input
                  type="text"
                  name="document_number"
                  value={formData.document_number}
                  onChange={handleChange}
                  required
                  className="form-control"
                />
              </div>
              <div className="col-md-6">
                <label>Razón Social</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
            </div>

            <div className="row mb-3">
              <TaxConditionField
                value={formData.tax_condition}
                onChange={handleChange}
                options={taxConditions}
              />
              <div className="col-md-6 pe-2">
                <label>Domicilio</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-2 pe-2">
                <label>Número</label>
                <input
                  type="text"
                  name="number"
                  value={formData.number}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
            </div>

            <div className="row mb-3">
              <AddressFields
                towns={towns}
                formData={formData}
                setFormData={setFormData}
              />
            </div>

            <div className="row mb-3">
              <ContactFields formData={formData} handleChange={handleChange} />
            </div>

            <div className="row py-4 justify-content-around">
              <button
                type="button"
                className="btn btn-outline-danger col-4 ms-4"
                onClick={handleCancel}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-outline-success col-4 ms-4"
                disabled={loading}
              >
                {loading ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
