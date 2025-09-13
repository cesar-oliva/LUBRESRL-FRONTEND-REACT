import React, { useState, useEffect } from 'react';
import {
  TownType,
  DocumentType,
  TaxConditionType,
  TaxRegimenType,
  SupplierType,
} from 'types';
import { SupplierPayload } from '@features/suppliers/types/supplier_payload_type';
import {
  useTaxConditionApi,
  useDocumentApi,
  useTownApi,
  useTaxRegimenApi,
} from '@apis';

export interface SupplierFormProps {
  onSubmit: (
    data: Omit<SupplierType, 'tax_condition' | 'town' | 'document_type'> & {
      document_type: number;
      tax_condition: number;
      town: number;
    }
  ) => void;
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
    state_id: '',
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

  const buildSupplierPayload = (data: SupplierType): SupplierPayload => {
    // Mapea regimens extrayendo el código de régimen solo si existe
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

  // ===== Inicializar datos en modo edición =====
  useEffect(() => {
    if (!initialData) return;

    setFormData((prev) => ({
      ...prev,
      document_type: initialData.document_type || { id: 0, name: '' }, // DocumentType
      document_number: initialData.document_number || '',
      tax_condition: initialData.tax_condition || { id: 0, name: '' }, // TaxConditionType
      town: initialData.town_detail || { id: 0, name: '' }, // siempre TownType
      state_id: initialData.town_detail?.city?.state?.id?.toString() || '',
      code: initialData.town_detail?.code || '',
      name: initialData.name || '',
      street: initialData.street || '',
      number: initialData.number || 0,
      website: initialData.website || '',
      phone: initialData.phone || '',
      email: initialData.email || '',
      contact_person: initialData.contact_person || '',
      regimens: initialData.regimens || [],
      is_active: initialData.is_active ?? true,
    }));
  }, [initialData, taxRegimens]);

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
    .filter((v, i, arr) => arr.indexOf(v) === i);

  const filteredTowns = towns.filter(
    (t) =>
      t.city.state?.id === Number(formData.state_id) && t.code === formData.code
  );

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

      console.log('payload', payload);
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

  if (loading) return <p>Cargando datos del formulario...</p>;

  console.log('Form regimens:', formData.regimens);
  console.log('Tax regimens:', taxRegimens);

  return (
    <>
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1040 }}
        onClick={onCancel}
      ></div>
      <div
        className="modal fade show"
        style={{ display: 'block', zIndex: 1050 }}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {initialData ? 'Editar Proveedor' : 'Crear Proveedor'}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancel}
                aria-label="Close"
              ></button>
            </div>

            {Object.keys(formErrors).length > 0 && (
              <div className="alert alert-danger m-2">
                {Object.entries(formErrors).map(([field, messages]) => (
                  <div key={field}>
                    <strong>{field}:</strong> {messages.join(', ')}
                  </div>
                ))}
              </div>
            )}

            <div className="modal-body">
              <form id="form_supplier" onSubmit={handleSubmit}>
                {/* --- Primer bloque --- */}
                <div className="row mb-3">
                  <div className="col-md-3 pe-2">
                    <label>Tipo de Documento</label>
                    <select
                      className="form-select"
                      name="document_type"
                      value={formData.document_type?.id ?? ''}
                      onChange={(e) => {
                        const sel = documents.find(
                          (doc) => doc.id === parseInt(e.target.value, 10)
                        );
                        if (sel)
                          setFormData({ ...formData, document_type: sel });
                      }}
                    >
                      <option value="">Seleccione</option>
                      {documents.map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-3 pe-2">
                    <label>Número</label>
                    <input
                      type="text"
                      name="numero"
                      className="form-control"
                      value={formData.document_number}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          document_number: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Razón Social</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                </div>

                {/* --- Condición tributaria y régimen --- */}
                <div className="row mb-3">
                  <div className="col-md-6 pe-2">
                    <label>Condición Tributaria</label>
                    <select
                      className="form-select"
                      name="tax_condition"
                      value={formData.tax_condition?.id ?? 0}
                      onChange={(e) => {
                        const sel = taxConditions.find(
                          (tc) => tc.id === parseInt(e.target.value, 10)
                        );
                        if (sel)
                          setFormData({ ...formData, tax_condition: sel });
                      }}
                    >
                      <option value={0}>Seleccione</option>
                      {taxConditions.map((tc) => (
                        <option key={tc.id} value={tc.id}>
                          {tc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label>Régimen</label>
                    <div
                      style={{
                        maxHeight: '150px',
                        overflowY: 'auto',
                        border: '1px solid #ccc',
                        padding: '8px',
                        borderRadius: '4px',
                      }}
                    >
                      {taxRegimens.map((tr) => {
                        const isChecked = formData.regimens.some(
                          (r) => r.code_regimen === tr.code_regimen
                        );
                        return (
                          <div key={tr.code_regimen} className="form-check">
                            <input
                              type="checkbox"
                              id={`regimen-${tr.code_regimen}`}
                              className="form-check-input"
                              checked={isChecked}
                              onChange={() => {
                                let newRegimens = [...formData.regimens];
                                if (isChecked) {
                                  // Quitar régimen
                                  newRegimens = newRegimens.filter(
                                    (r) => r.code_regimen !== tr.code_regimen
                                  );
                                } else {
                                  // Agregar régimen
                                  newRegimens.push(tr);
                                }
                                setFormData({
                                  ...formData,
                                  regimens: newRegimens,
                                });
                              }}
                            />
                            <label
                              htmlFor={`regimen-${tr.code_regimen}`}
                              className="form-check-label"
                            >
                              {tr.description}
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* --- Dirección: estado, código, localidad --- */}

                <div className="row mb-3">
                  <div className="col-md-8 pe-2">
                    <label>Domicilio</label>
                    <input
                      type="text"
                      name="street"
                      className="form-control"
                      value={formData.street}
                      onChange={(e) =>
                        setFormData({ ...formData, street: e.target.value })
                      }
                    />
                  </div>

                  <div className="col-md-4 pe-2">
                    <label>Número</label>
                    <input
                      type="text"
                      name="number"
                      className="form-control"
                      value={formData.number}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          number: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-md-4 pe-2">
                    <label>Estado</label>
                    <select
                      className="form-select"
                      name="state_id"
                      value={formData.state_id}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          state_id: e.target.value,
                          code: '',
                          town: { id: 0, name: '' },
                        })
                      }
                    >
                      <option value="">Seleccione</option>
                      {states.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4 pe-2">
                    <label>Código</label>
                    <select
                      className="form-select"
                      name="code"
                      value={formData.code}
                      onChange={(e) =>
                        setFormData({ ...formData, code: e.target.value })
                      }
                      disabled={!formData.state_id}
                    >
                      <option value="">Seleccione</option>
                      {filteredCodes.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label>Localidad</label>
                    <select
                      className="form-select"
                      name="town"
                      value={formData.town?.id ?? 0}
                      onChange={(e) => {
                        const sel = filteredTowns.find(
                          (t) => t.id === parseInt(e.target.value, 10)
                        );
                        if (sel) setFormData({ ...formData, town: sel });
                      }}
                      disabled={!formData.code}
                    >
                      <option value={0}>Seleccione</option>
                      {filteredTowns.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-md-4 pe-2">
                    <label>Contacto</label>
                    <input
                      type="text"
                      name="contact_person"
                      className="form-control"
                      value={formData.contact_person}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contact_person: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="col-md-3 pe-2">
                    <label>Teléfono</label>
                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>

                  <div className="col-md-5 pe-2">
                    <label>Email</label>
                    <input
                      type="text"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-12 pe-2">
                    <label>Website</label>
                    <input
                      type="text"
                      name="website"
                      className="form-control"
                      value={formData.website}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          website: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* --- Botones --- */}
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancel}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {initialData ? 'Actualizar' : 'Guardar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
