import React, { useState, useEffect } from "react";
import { TownType } from 'types/town_type';
import { DocumentType } from 'types/document_type';
import { TaxConditionType } from 'types/tax_condition_type';
import { useTaxConditionApi } from "@apis/tax_condition_api";
import { useDocumentApi } from "@apis/document_type_api";
import { useSupplierApi } from "@apis/supplier_api";
import { useTownApi } from "@apis/town_api";
import { SupplierType } from 'types/supplier_type';

interface UpdateSupplierModalProps {
  supplier: SupplierType;               // Proveedor a editar
  onCancel: () => void;                 // Función para cerrar el modal sin guardar
  onSuccess: (message: string) => void; // Función para mostrar mensaje de éxito
  onUpdate: (updated: SupplierType) => void; // Callback con el proveedor actualizado
}

export default function UpdateSupplierModal({ supplier, onCancel, onSuccess, onUpdate }: UpdateSupplierModalProps) {
  const { fetchTownsList } = useTownApi();
  const { fetchDocumentTypesList } = useDocumentApi();
  const { fetchTaxConditionsList } = useTaxConditionApi();
  const { updateSupplier } = useSupplierApi();

  const blankTown: TownType = {
    id: 0,
    code: "",
    name: "",
    city: {
      id: 0,
      name: "",
      full_name: "",
      category: "",
      centroid: { id: 0, latitude: "", longitude: "" },
      state: { id: 0, name: "", full_name: "", iso_id: "", iso_name: "", country: { id: 0, name: "" } }
    }
  };

  // Estado para manejar el formulario
  const [formData, setFormData] = useState({
    document_type: supplier.document_type?.id || '',
    document_number: supplier.document_number || '',
    name: supplier.name || '',
    street: supplier.street || '',
    number: supplier.number || '',
    state_id: supplier.town?.city?.state?.id || '',
    code: supplier.town?.code || '',
    town: supplier.town || blankTown,
    contact_person: supplier.contact_person || '',
    phone: supplier.phone || '',
    email: supplier.email || '',
    website: supplier.website || '',
    tax_condition: supplier.tax_condition?.id || '',
    regimen: supplier.regimen?.id || '',
    is_exclusion: supplier.is_exclusion || false,
    exclusion_deadline: supplier.exclusion_deadline || '',
    exclusion_rate: supplier.exclusion_rate || '',
  });

  // Errores para mostrar mensajes del backend
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});

  // Estados para datos externos
  const [towns, setTowns] = useState<TownType[]>([]);
  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorLoading, setErrorLoading] = useState<string | null>(null);

  // Cargar datos externos (documentos, towns, tax conditions)
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchTownsList(),
      fetchDocumentTypesList(),
      fetchTaxConditionsList()
    ])
      .then(([townList, docTypes, taxConds]) => {
        setTowns(townList);
        setDocuments(docTypes);
        setTaxConditions(taxConds);
      })
      .catch(err => setErrorLoading(err.message || "Error al cargar datos"))
      .finally(() => setLoading(false));
  }, [fetchTownsList, fetchDocumentTypesList, fetchTaxConditionsList]);

  // Preparar selects dependientes
  const states = Array.from(new Map(towns.map(t => [t.city.state.id, t.city.state])).values());
  const filteredCodes = Array.from(new Set(towns.filter(t => t.city.state.id.toString() === formData.state_id).map(t => t.code)));
  const filteredTowns = towns.filter(t => t.code === formData.code);

  // Handler para inputs y selects
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'state_id') {
      // Resetear código y localidad cuando cambia estado
      setFormData(prev => ({ ...prev, state_id: value, code: '', town: blankTown }));
    } else if (name === 'code') {
      // Resetear localidad cuando cambia código postal
      setFormData(prev => ({ ...prev, code: value, town: blankTown }));
    } else if (name === 'town') {
      // Seleccionar localidad entera según id
      const selectedTown = filteredTowns.find(t => t.id.toString() === value);
      if (selectedTown) setFormData(prev => ({ ...prev, town: selectedTown }));
      else setFormData(prev => ({ ...prev, town: blankTown }));
    } else if (name === 'document_type') {
      const selectedDoc = documents.find(d => d.id.toString() === value);
      if (selectedDoc) setFormData(prev => ({ ...prev, document_type: selectedDoc.id.toString() }));
      else setFormData(prev => ({ ...prev, document_type: '' }));
    } else if (name === 'tax_condition') {
      const selectedTaxCond = taxConditions.find(tc => tc.id.toString() === value);
      if (selectedTaxCond) setFormData(prev => ({ ...prev, tax_condition: selectedTaxCond.id.toString() }));
      else setFormData(prev => ({ ...prev, tax_condition: '' }));
    } else if (name === 'regimen') {
      const selectedRegimen = taxConditions.find(tc => tc.id.toString() === value);
      if (selectedRegimen) setFormData(prev => ({ ...prev, regimen: selectedRegimen.id.toString() }));
      else setFormData(prev => ({ ...prev, regimen: '' }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Handler submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormErrors({});
    setErrorLoading(null);

    // Construir payload
    const payload = {
      document_type: formData.document_type ? parseInt(formData.document_type) : null,
      document_number: formData.document_number,
      name: formData.name,
      street: formData.street,
      number: formData.number,
      state_id: formData.state_id ? parseInt(formData.state_id) : null,
      code: formData.code,
      town: formData.town?.id && formData.town.id > 0 ? formData.town.id : null,
      contact_person: formData.contact_person,
      phone: formData.phone,
      email: formData.email,
      website: formData.website,
      tax_condition: formData.tax_condition ? parseInt(formData.tax_condition) : null,
      regimen: formData.regimen ? parseInt(formData.regimen) : null,
      is_exclusion: formData.is_exclusion,
      exclusion_deadline: formData.exclusion_deadline,
      exclusion_rate: formData.exclusion_rate,
    };

    try {
      const updated = await updateSupplier(supplier.id, payload);
      onSuccess("Proveedor actualizado correctamente");
      onUpdate(updated);
      onCancel();
    } catch (err: any) {
      if (err?.response?.data?.errors) {
        setFormErrors(err.response.data.errors);
      } else {
        setErrorLoading(err.message || "Error desconocido");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Cargando datos...</p>;
  if (errorLoading) return <p className="text-danger">Error: {errorLoading}</p>;

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1040 }}
        onClick={onCancel}
      ></div>

      {/* Modal */}
      <div
        className="modal fade show"
        style={{ display: 'block', zIndex: 1050 }}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title">Editar Proveedor</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancel}
                aria-label="Cerrar"
              ></button>
            </div>

            {/* Errores backend */}
            {Object.keys(formErrors).length > 0 && (
              <div className="alert alert-danger m-2">
                {Object.entries(formErrors).map(([field, messages]) => (
                  <div key={field}>
                    <strong>{field}:</strong> {messages.join(', ')}
                  </div>
                ))}
              </div>
            )}

            {/* Body */}
            <div className="modal-body">
              <form id="form_supplier" onSubmit={handleSubmit}>
                <nav>
                  <div className="nav nav-tabs" id="nav-tab" role="tablist">
                    <button
                      className="nav-item nav-link active"
                      id="nav-general-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#nav-general"
                      type="button"
                      role="tab"
                      aria-controls="nav-general"
                      aria-selected="true"
                    >
                      General
                    </button>
                    <button
                      className="nav-item nav-link"
                      id="nav-tax-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#nav-tax"
                      type="button"
                      role="tab"
                      aria-controls="nav-tax"
                      aria-selected="false"
                    >
                      Tributario
                    </button>
                    <button
                      className="nav-item nav-link"
                      id="nav-contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#nav-contact"
                      type="button"
                      role="tab"
                      aria-controls="nav-contact"
                      aria-selected="false"
                    >
                      Contacto
                    </button>
                  </div>
                </nav>
                <div className="tab-content py-3" id="nav-tabContent">
                  {/* General Tab */}
                  <div
                    className="tab-pane fade show active"
                    id="nav-general"
                    role="tabpanel"
                    aria-labelledby="nav-general-tab"
                  >
                    <div className="row mb-3">
                      <div className="col-md-3 pe-2">
                        <label>Tipo de Documento</label>
                        <select
                          className="form-select"
                          name="document_type"
                          value={formData.document_type}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Seleccione</option>
                          {documents.map(doc => (
                            <option key={doc.id} value={doc.id}>
                              {doc.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-3 pe-2">
                        <label>CUIT</label>
                        <input
                          type="text"
                          name="document_number"
                          className="form-control"
                          value={formData.document_number}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label>Razón Social</label>
                        <input
                          type="text"
                          name="name"
                          className="form-control"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-md-6 pe-2">
                        <label>Calle</label>
                        <input
                          type="text"
                          name="street"
                          className="form-control"
                          value={formData.street}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-2 pe-2">
                        <label>Número</label>
                        <input
                          type="text"
                          name="number"
                          className="form-control"
                          value={formData.number}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-4 pe-2">
                        <label>Provincia</label>
                        <select
                          className="form-select"
                          name="state_id"
                          value={formData.state_id}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Seleccione</option>
                          {states.map(state => (
                            <option key={state.id} value={state.id}>
                              {state.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-md-4 pe-2">
                        <label>Código Postal</label>
                        <select
                          className="form-select"
                          name="code"
                          value={formData.code}
                          onChange={handleChange}
                          required
                          disabled={!formData.state_id}
                        >
                          <option value="">Seleccione</option>
                          {filteredCodes.map(code => (
                            <option key={code} value={code}>
                              {code}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-8 pe-2">
                        <label>Localidad</label>
                        <select
                          className="form-select"
                          name="town"
                          value={formData.town?.id || ""}
                          onChange={handleChange}
                          required
                          disabled={!formData.code}
                        >
                          <option value="">Seleccione</option>
                          {filteredTowns.map(town => (
                            <option key={town.id} value={town.id}>
                              {town.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Tributario Tab */}
                  <div
                    className="tab-pane fade"
                    id="nav-tax"
                    role="tabpanel"
                    aria-labelledby="nav-tax-tab"
                  >
                    <div className="row mb-3">
                      <div className="col-md-6 pe-2">
                        <label>Condición Tributaria</label>
                        <select
                          className="form-select"
                          name="tax_condition"
                          value={formData.tax_condition}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Seleccione</option>
                          {taxConditions.map(tc => (
                            <option key={tc.id} value={tc.id}>
                              {tc.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-md-6 pe-2">
                        <label>Régimen</label>
                        <select
                          className="form-select"
                          name="regimen"
                          value={formData.regimen}
                          onChange={handleChange}
                        >
                          <option value="">Seleccione</option>
                          {taxConditions.map(tc => (
                            <option key={tc.id} value={tc.id}>
                              {tc.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-check mb-3">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="is_exclusion"
                        name="is_exclusion"
                        checked={formData.is_exclusion}
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="is_exclusion">
                        Exclusión
                      </label>
                    </div>

                    {formData.is_exclusion && (
                      <>
                        <div className="row mb-3">
                          <div className="col-md-6 pe-2">
                            <label>Vencimiento Exclusión</label>
                            <input
                              type="date"
                              name="exclusion_deadline"
                              className="form-control"
                              value={formData.exclusion_deadline}
                              onChange={handleChange}
                            />
                          </div>
                          <div className="col-md-6 pe-2">
                            <label>Tasa Exclusión</label>
                            <input
                              type="text"
                              name="exclusion_rate"
                              className="form-control"
                              value={formData.exclusion_rate}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Contacto Tab */}
                  <div
                    className="tab-pane fade"
                    id="nav-contact"
                    role="tabpanel"
                    aria-labelledby="nav-contact-tab"
                  >
                    <div className="row mb-3">
                      <div className="col-md-6 pe-2">
                        <label>Persona Contacto</label>
                        <input
                          type="text"
                          name="contact_person"
                          className="form-control"
                          value={formData.contact_person}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-6 pe-2">
                        <label>Teléfono</label>
                        <input
                          type="text"
                          name="phone"
                          className="form-control"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="row mb-3">
                      <div className="col-md-6 pe-2">
                        <label>Email</label>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-6 pe-2">
                        <label>Website</label>
                        <input
                          type="text"
                          name="website"
                          className="form-control"
                          value={formData.website}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer con botones */}
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={onCancel}
                    disabled={submitting}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-outline-success"
                    disabled={submitting}
                  >
                    {submitting ? "Guardando..." : "Guardar"}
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
