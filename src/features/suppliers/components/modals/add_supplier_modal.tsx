import React, { useState, useEffect } from 'react';
import { TownType, DocumentType, TaxConditionType } from 'types';
import { SupplierFormValues } from '@features/suppliers/Types/supplier_form_values_type';
import { useTaxConditionApi, useDocumentApi, useTownApi } from '@apis';

export interface SupplierFormProps {
  onSubmit: (
    data: Omit<SupplierFormValues, 'tax_condition' | 'town' | 'document_type'> & {
      document_type: number;
      tax_condition: number;
      town: number;
    }
  ) => void;
  onCancel: () => void;
  onSuccess: (message: string) => void;
  initialData?: SupplierFormValues;
}

export default function AddSupplierModal({
  onSubmit,
  onCancel,
  onSuccess,
  initialData,
}: SupplierFormProps) {
  // ===== Estado del formulario =====
  const [formData, setFormData] = useState({
    document_type: { id: 0, name: '' },
    cuit: '',
    tax_condition: { id: 0, name: '' },
    town: { id: 0, name: '' },
    state_id: '',   // 👈 para provincia
    code: '',       // 👈 para código postal
    name: '',
    street: '',
    number: '',
    website: '',
    phone: '',
    email: '',
    contact_person: '',
    is_active: true,
  });

  //info que espera la API
  const buildSupplierPayload = (data: SupplierFormValues) => ({
    document_type: data.document_type.id, // solo el id
    cuit: data.cuit.trim(),
    tax_condition: data.tax_condition.id, // solo el id
    town: data.town.id, // solo el id
    name: data.name.trim(),
    street: data.street.trim(),
    number: parseInt(data.number as string, 10), // entero
    website: data.website || null,
    phone: data.phone.trim(),
    email: data.email.trim(),
    contact_person: data.contact_person.trim(),
  });

  // ===== Carga de datos para selects =====
  const [towns, setTowns] = useState<TownType[]>([]);
  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({}); //manejo de errores

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const { fetchTownsList } = useTownApi();
        const { fetchDocumentTypesList } = useDocumentApi();
        const { fetchTaxConditionsList } = useTaxConditionApi();

        const [townsData, documentsData, taxConditionsData] = await Promise.all(
          [fetchTownsList(), fetchDocumentTypesList(), fetchTaxConditionsList()]
        );
        setTowns(townsData);
        setDocuments(documentsData);
        setTaxConditions(taxConditionsData);
      } catch (err: any) {
        if (err.response?.data) {
          setFormErrors(err.response.data); // guarda exactamente los keys
        } else {
          alert('Error inesperado al guardar el proveedor');
        }
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [initialData]); // Añade initialData a las dependencias para que se actualice en modo edición

 // ===== combos anidados =====

  // Devuelve lista única de provincias

const states = Array.from(
  new Map(
    towns
      .filter((t) => t.state)             // ahora revisa t.state
      .map((t) => [t.state!.id, t.state!])
  ).values()
);


// Devuelve códigos filtrados por provincia seleccionada
const filteredCodes = towns
  .filter((t) => t.state?.id === Number(formData.state_id))
  .map((t) => t.code)
  .filter((v, i, arr) => arr.indexOf(v) === i);

// Devuelve towns filtrados por provincia + código postal
const filteredTowns = towns.filter(
  (t) => t.state?.id === Number(formData.state_id) && t.code === formData.code
);
  // ===== Manejo de submit =====

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({}); // limpiar errores previos

    try {
      const payload = buildSupplierPayload(formData);
      console.log('Payload a enviar:', payload);

      // ⚡️ Aquí solo llamamos al API
      await onSubmit(payload);

      // Solo mostramos success si no hay errores
      onSuccess(`Proveedor ${initialData ? 'actualizado' : 'agregado'} ✅`);
    } catch (err: any) {
      // Backend devuelve los errores por campo
      if (err.response?.data) {
        setFormErrors(err.response.data);
        return; // NO mostramos success
      } else {
        alert('Error inesperado al guardar el proveedor');
      }
    }
  };

  // ===== Renderizado condicional =====
  if (loading) {
    return <p>Cargando datos del formulario...</p>;
  }

  if (error) {
    return <p className="text-danger">{error}</p>;
  }

  // Si los datos están cargados, muestra el formulario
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

            {/* Errores del backend */}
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
                {/* Primera fila */}
                <div className="row mb-3">
                  <div className="col-md-3 pe-2">
                    <label>Tipo</label>
                    <select
                      className="form-select"
                      name="document_type"
                      value={formData.document_type?.id || ''}
                      onChange={(e) => {
                        const sel = documents.find((doc) => doc.id === parseInt(e.target.value));
                        if (sel) setFormData({ ...formData, document_type: sel });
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
                    <label>CUIT</label>
                    <input
                      type="text"
                      name="cuit"
                      className="form-control"
                      value={formData.cuit}
                      onChange={(e) =>
                        setFormData({ ...formData, cuit: e.target.value })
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

                {/* Segunda fila */}
                <div className="row mb-3">
                  <div className="col-md-4 pe-2">
                    <label>Condición Tributaria</label>
                    <select
                      className="form-select"
                      name="tax_condition"
                      value={formData.tax_condition?.id || ''}
                      onChange={(e) => {
                        const sel = taxConditions.find(
                          (tc) => tc.id === parseInt(e.target.value)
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

                  <div className="col-md-6 pe-2">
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

                  <div className="col-md-2 pe-2">
                    <label>Número</label>
                    <input
                      type="text"
                      name="number"
                      className="form-control"
                      value={formData.number}
                      onChange={(e) =>
                        setFormData({ ...formData, number: e.target.value })
                      }
                    />
                  </div>
                </div>

                {/* Tercera fila */}
                <div className="row mb-3">
                  <div className="col-md-3">
                    <label>Provincia</label>
                     <select
                      className="form-select"
                      name="state_id"
                      value={formData.state_id || ''}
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
                      {states.map((state) => (
                        <option key={state.id} value={state.id}>
                          {state.name}
                        </option>
                      ))}
                    </select> 
                  </div>

                  <div className="col-md-3">
                    <label>Código Postal</label>
                    <select
                      className="form-select"
                      name="code"
                      value={formData.code || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, code: e.target.value })
                      }
                      disabled={!formData.state_id}
                    >
                      <option value="">Seleccione</option>
                      {filteredCodes.map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select> 
                  </div>

                  <div className="col-md-6 pe-2">
                    <label>Localidad</label>
                    <select
                      className="form-select"
                      name="town"
                      value={formData.town?.id || ''}
                      onChange={(e) => {
                        const sel = filteredTowns.find(
                          (t) => t.id === parseInt(e.target.value)
                        );
                        if (sel) setFormData({ ...formData, town: sel });
                      }}
                      disabled={!formData.code}
                    >
                      <option value="">Seleccione</option>
                      {filteredTowns.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contacto, teléfono y email */}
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

                {/* Website */}
                <div className="row mb-3">
                  <div className="col-md-12 pe-2">
                    <label>Website</label>
                    <input
                      type="text"
                      name="website"
                      className="form-control"
                      value={formData.website}
                      onChange={(e) =>
                        setFormData({ ...formData, website: e.target.value })
                      }
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="row py-4 justify-content-around">
                  <button
                    type="button"
                    className="btn btn-outline-danger col-4 ms-4"
                    onClick={onCancel}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-outline-success col-4 ms-4"
                  >
                    Guardar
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
