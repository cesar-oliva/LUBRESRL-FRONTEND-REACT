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
} from '@features/suppliers/types';
import { TownType } from 'types/town_type';
import {
  useTaxConditionApi,
  useDocumentApi,
  useTownApi,
  useTaxRegimenApi,
} from '@apis';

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
    document_type: { id: 1, name: 'CUIT' },
    document_number: '',
    tax_condition: { id: 0, name: '' },
    town: { id: 0, name: '' },
    state_id: 0,
    code: '',
    name: '',
    street: '',
    number: 0,
    website: '',
    phone: '',
    email: '',
    contact_person: '',
    regimens: [] as TaxRegimenType[],
    is_active: true,
  });

  const [towns, setTowns] = useState<TownType[]>([]);
  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);
  const [taxRegimens, setTaxRegimens] = useState<TaxRegimenType[]>([]);
  const [loading, setLoading] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});

  const buildSupplierPayload = (data: typeof formData): SupplierPayload => {
    const regimenCodes: string[] = data.regimens
      .map((r) => String(r.code_regimen))
      .filter((code) => code.length > 0);

    return {
      document_type: data.document_type.id,
      tax_condition: data.tax_condition.id,
      town: data.town.id,
      regimens: regimenCodes,
      document_number: data.document_number.trim(),
      name: data.name.trim(),
      street: data.street.trim(),
      number: data.number,
      website: data.website ? data.website.trim() : null,
      phone: data.phone.trim(),
      email: data.email.trim(),
      contact_person: data.contact_person.trim(),
      updated_date: new Date().toISOString(),
      is_active: data.is_active,
    };
  };

  // ===== Inicializar datos en modo edición =====
  useEffect(() => {
    if (!initialData) return;

    setFormData((prev) => ({
      ...prev,
      document_type: initialData.document_type || { id: 0, name: '' },
      document_number: initialData.document_number || '',
      tax_condition: initialData.tax_condition || { id: 0, name: '' },
      town: initialData.town_detail || { id: 0, name: '' },
      state_id: initialData.town_detail?.city?.state?.id || 0,
      code: initialData.town_detail?.code || '',
      name: initialData.name || '',
      street: initialData.street || '',
      number: initialData.number || 0,
      website: initialData.website || '',
      phone: initialData.phone || '',
      email: initialData.email || '',
      contact_person: initialData.contact_person || '',
      regimens: initialData.regimens_detail || [],
      is_active: initialData.is_active ?? true,
    }));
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

        const [townsData, documentsData, taxConditionsData, taxRegimensData] =
          await Promise.all([
            fetchTownsList(),
            fetchDocumentTypesList(),
            fetchTaxConditionsList(),
            fetchTaxRegimensList(),
          ]);

        setTowns(townsData);
        setDocuments(documentsData);
        setTaxConditions(taxConditionsData);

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
    .filter((t) => t.city.state?.id === Number(formData.state_id))
    .map((t) => t.code)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .sort((a, b) => Number(a) - Number(b));

  const filteredTowns = towns.filter(
    (t) =>
      t.city.state?.id === Number(formData.state_id) && t.code === formData.code
  );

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
              onChange={(e) =>
                setFormData({ ...formData, document_number: e.target.value })
              }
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
        {/* Otros */}
        <div className="row">
          <div className="col-md-8 pe-2">
            <TextInput
              label="Domicilio"
              name="street"
              value={formData.street}
              onChange={(e) =>
                setFormData({ ...formData, street: e.target.value })
              }
            />
          </div>
          <div className="col-md-4 pe-2">
            <TextInput
              label="Número"
              name="number"
              value={formData.number}
              onChange={(e) =>
                setFormData({ ...formData, number: Number(e.target.value) })
              }
            />
          </div>
        </div>
        <div className="row">
          {/* Estado */}
          <div className="col-md-4 pe-2">
            <SelectInputAnidate
              label="Estado"
              name="state_id"
              value={formData.state_id}
              options={states}
              getOptionLabel={(s) => s.name}
              getOptionValue={(s) => s.id}
              onChange={(selected) =>
                setFormData({
                  ...formData,
                  state_id: selected?.id ?? 0,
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
              disabled={!formData.state_id}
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
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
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
