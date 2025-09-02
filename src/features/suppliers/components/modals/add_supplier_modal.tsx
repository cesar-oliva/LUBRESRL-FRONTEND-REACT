import React, { useState, useEffect } from "react"; // React y hooks
import { TownType } from 'types/town_type'; // Tipado de Town
import { DocumentType } from 'types/document_type'; // Tipado de DocumentType
import { TaxConditionType } from 'types/tax_condition_type'; // Tipado de TaxCondition
import { useTaxConditionApi } from "@apis/tax_condition_api"; // API para condiciones tributarias
import { useDocumentApi } from "@apis/document_type_api"; // API para tipos de documentos
import { useSupplierApi } from "@apis/supplier_api"; // API para proveedores
import { useTownApi } from "@apis/town_api"; // API para localidades

// Props que recibe el modal
interface SupplierFormProps {
  onSubmit: (data: any) => void; // callback al enviar (actualmente no se usa onSubmit dentro del modal, se podría integrar)
  onCancel: () => void; // callback para cerrar modal
  onSuccess: (message: string) => void; // callback para mostrar mensaje de éxito
  initialData?: any; // datos iniciales (para edición)
}

// Componente principal
export default function SupplierModal({ onSubmit, onCancel, onSuccess, initialData }: SupplierFormProps) {
  const { fetchTownList } = useTownApi();
  const { fetchDocumentTypes } = useDocumentApi();
  const { createSupplier } = useSupplierApi();
  const { fetchTaxConditions } = useTaxConditionApi();

  // Estados de carga y mensaje general
  const [loading, setLoading] = useState(false); // Indica si se está enviando el formulario
  const [message, setMessage] = useState<string | null>(null); // Mensajes de error o info

  // BlankTown: objeto por defecto para town (evita nulls)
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
      state: {
        id: 0,
        name: "",
        full_name: "",
        iso_id: "",
        iso_name: "",
        country: { id: 0, name: "" },
      },
    },
  };

  // Estado del formulario
  const [formData, setFormData] = useState({
    document_type: initialData?.document_type.toString() || "",
    cuit: initialData?.cuit || "",
    tax_condition: initialData?.tax_condition.toString() || "",
    name: initialData?.name || "",
    street: initialData?.street || "",
    number: initialData?.number.toString() || "",
    state_id: initialData?.town?.city.state.id.toString() || "",
    code: initialData?.town?.code || "",
    town: initialData?.town || blankTown,
    website: initialData?.website || "",
    contact_person: initialData?.contact_person || "",
    phone: initialData?.phone || "",
    email: initialData?.email || "",
  });

  // Estados de datos externos
  const [towns, setTowns] = useState<TownType[]>([]);
  const [loadingTowns, setLoadingTowns] = useState(true);
  const [errorTowns, setErrorTowns] = useState<string | null>(null);

  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [loadingDocuments, setLoadingDocuments] = useState(true);
  const [errorDocuments, setErrorDocuments] = useState<string | null>(null);

  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);
  const [loadingTaxCond, setLoadingTaxCond] = useState(true);
  const [errorTaxCond, setErrorTaxCond] = useState<string | null>(null);

  // useEffect para cargar todos los datos necesarios al montar el modal
  useEffect(() => {
    fetchTownList()
      .then(data => setTowns(data))
      .catch(err => setErrorTowns(err.message || "Error al cargar localidades"))
      .finally(() => setLoadingTowns(false));

    fetchDocumentTypes()
      .then(data => setDocuments(data))
      .catch(err => setErrorDocuments(err.message || "Error al cargar documentos"))
      .finally(() => setLoadingDocuments(false));

    fetchTaxConditions()
      .then(data => setTaxConditions(data))
      .catch(err => setErrorTaxCond(err.message || "Error al cargar condiciones"))
      .finally(() => setLoadingTaxCond(false));
  }, []);

  // Extraer provincias únicas para el select
  const states = [...new Map(towns.map(t => [t.state.id, t.state])).values()];

  // Filtrar códigos postales por provincia seleccionada
  const filteredCodes = [...new Set(
    towns
      .filter(t => t.state.id === parseInt(formData.state_id))
      .map(t => t.code)
  )];

  // Filtrar localidades por código postal seleccionado
  const filteredTowns = towns.filter(t => t.code === formData.code);

  // Handler genérico para inputs y selects
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handler de submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const payload = {
        cuit: formData.cuit,
        name: formData.name,
        street: formData.street,
        number: formData.number ? parseInt(formData.number) : null,
        town: formData.town?.id > 0 ? formData.town.id : null, 
        tax_condition: formData.tax_condition ? parseInt(formData.tax_condition) : null,
        document_type: formData.document_type ? parseInt(formData.document_type) : null,
        website: formData.website || null,
        contact_person: formData.contact_person || null,
        phone: formData.phone || null,
        email: formData.email || null,
      };

      console.log("Payload a enviar:", payload); // útil para debugging

      const result = await createSupplier(payload); // Llamada API
      onSuccess("Proveedor creado con éxito"); // Callback al éxito

      // Resetear form
      setFormData({
        document_type: "",
        cuit: "",
        tax_condition: "",
        name: "",
        street: "",
        number: "",
        state_id: "",
        code: "",
        town: blankTown,
        website: "",
        contact_person: "",
        phone: "",
        email: "",
      });

      onCancel(); // Cierra el modal
    } catch (err: any) {
      setMessage(err?.message || "Error desconocido"); // Mostrar error
    } finally {
      setLoading(false);
    }
  };

  // Handler de cancelar (resetea town)
  const handleCancel = () => {
    setFormData({
      ...formData,
      town: blankTown,
    });
    onCancel();
  };

  // Mostrar estados de carga y errores
  if (loadingTowns) return <p>Cargando localidades...</p>; // Puede combinarse con un loader único
  if (errorTowns) return <p>Error: {errorTowns}</p>;
  if (loadingDocuments) return <p>Cargando documentos...</p>;
  if (errorDocuments) return <p>Error: {errorDocuments}</p>;
  if (loadingTaxCond) return <p>Cargando condiciones tributarias...</p>;
  if (errorTaxCond) return <p>Error: {errorTaxCond}</p>;

  // JSX del modal
  return (
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Crear Proveedor</h5>
        </div>
        {message && <div className="alert alert-info mt-2">{message}</div>}
        <div className="modal-body">
          <form id="form_supplier" onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-3 pe-2">
                <label>Tipo de Documento</label>
                <select
                  className="form-select"
                  name="document_type"
                  value={formData.document_type}
                  onChange={handleChange}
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
                <label>Cuit</label>
                <input
                  type="text"
                  name="cuit"
                  maxLength={11}
                  minLength={11}
                  className="form-control"
                  value={formData.cuit}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Razón Social</label>
                <input
                  type="text"
                  name="name"
                  maxLength={40}
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-4 pe-2">
                <label>Condición Tributaria</label>
                <select
                  className="form-select"
                  name="tax_condition"
                  value={formData.tax_condition}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccione</option>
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
                  maxLength={40}
                  className="form-control"
                  value={formData.street}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-2 pe-2">
                <label>Número</label>
                <input
                  type="text"
                  name="number"
                  maxLength={5}
                  className="form-control"
                  value={formData.number}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-3">
                <label>Provincia</label>
                <select
                  className="form-select"
                  name="state_id"
                  value={formData.state_id}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      state_id: e.target.value,
                      code: "",
                      town_id: "",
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
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      code: e.target.value,
                    })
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
                value={formData.town.id}
                onChange={e => {
                  const townId = parseInt(e.target.value);
                  setFormData(prev => ({ ...prev, town: townId }));
                }}
                disabled={!formData.code}
              >
                <option value="">Seleccione</option>
                {filteredTowns.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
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
                  maxLength={40}
                  className="form-control"
                  value={formData.contact_person}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-3 pe-2">
                <label>Telefono</label>
                <input
                  type="text"
                  name="phone"
                  maxLength={10}
                  className="form-control"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-5 pe-2">
                <label>email</label>
                <input
                  type="text"
                  name="email"
                  maxLength={40}
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="row mb-1">
              <div className="col-md-12 pe-2">
                <label>Website</label>
                <input
                  type="text"
                  name="website"
                  maxLength={40}
                  className="form-control"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>       
            </div>
            <div className="row py-4 justify-content-around">
              <button type="button" className="btn btn-outline-danger col-4 ms-4" onClick={onCancel}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-outline-success col-4 ms-4">
                Guardar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}