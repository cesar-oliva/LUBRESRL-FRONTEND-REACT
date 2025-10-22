import React, { useState, useEffect } from "react";
import { TownType } from 'types/town_type';
import { DocumentType } from 'types/document_type';
import { TaxConditionType } from 'types/tax_condition_type';
import { useTaxConditionApi } from "@features/suppliers/apis/tax_condition_api";
import { useDocumentApi } from "@features/suppliers/apis/document_type_api";
import { useSupplierApi } from "@features/suppliers/apis/supplier_api";
import { useTownApi } from "@features/common/apis/town_api";
import { SupplierType } from 'types/supplier_type';

// Props que recibe el modal
interface UpdateSupplierModalProps {
  supplier: SupplierType;               // Proveedor a editar
  onCancel: () => void;                 // Función para cerrar el modal sin guardar
  onSuccess: (message: string) => void; // Función para mostrar mensaje de éxito
}

// Componente principal del modal
export default function UpdateSupplierModal({ supplier, onCancel, onSuccess }: UpdateSupplierModalProps) {
  // Hooks de APIs para cargar datos externos
  const { fetchTownList } = useTownApi();
  const { fetchDocumentTypes } = useDocumentApi();
  const { fetchTaxConditions } = useTaxConditionApi();
  const { updateSupplier } = useSupplierApi(); // Función para actualizar proveedor

  // Estados de control
  const [loading, setLoading] = useState(false);       // Indica si se está enviando el formulario
  const [message, setMessage] = useState<string | null>(null); // Mensaje de error o info

  // Objeto por defecto para localidad (evita nulls)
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

  // Estado del formulario, prellenado con los datos del proveedor
  const [formData, setFormData] = useState({
    document_type: supplier.document_type?.toString() || "",
    cuit: supplier.cuit || "",
    tax_condition: supplier.tax_condition?.toString() || "",
    name: supplier.name || "",
    street: supplier.street || "",
    number: supplier.number?.toString() || "",
    state_id: supplier.town?.city.state.id.toString() || "",
    code: supplier.town?.code || "",
    town: supplier.town || blankTown,
    website: supplier.website || "",
    contact_person: supplier.contact_person || "",
    phone: supplier.phone || "",
    email: supplier.email || "",
  });

  // Estados para datos externos
  const [towns, setTowns] = useState<TownType[]>([]);
  const [documents, setDocuments] = useState<DocumentType[]>([]);
  const [taxConditions, setTaxConditions] = useState<TaxConditionType[]>([]);

  const [loadingTowns, setLoadingTowns] = useState(true);
  const [loadingDocuments, setLoadingDocuments] = useState(true);
  const [loadingTaxCond, setLoadingTaxCond] = useState(true);

  const [errorTowns, setErrorTowns] = useState<string | null>(null);
  const [errorDocuments, setErrorDocuments] = useState<string | null>(null);
  const [errorTaxCond, setErrorTaxCond] = useState<string | null>(null);

  // useEffect: Cargar datos externos al montar el modal
  useEffect(() => {
    fetchTownList()
      .then(setTowns) // Guardar localidades
      .catch(err => setErrorTowns(err.message))
      .finally(() => setLoadingTowns(false));

    fetchDocumentTypes()
      .then(setDocuments) // Guardar tipos de documento
      .catch(err => setErrorDocuments(err.message))
      .finally(() => setLoadingDocuments(false));

    fetchTaxConditions()
      .then(setTaxConditions) // Guardar condiciones tributarias
      .catch(err => setErrorTaxCond(err.message))
      .finally(() => setLoadingTaxCond(false));
  }, []);

  // Preparación de selects dependientes
  const states = [...new Map(towns.map(t => [t.state.id, t.state])).values()]; // Provincias únicas
  const filteredCodes = [...new Set(towns.filter(t => t.state.id === parseInt(formData.state_id)).map(t => t.code))]; // Códigos postales filtrados por provincia
  const filteredTowns = towns.filter(t => t.code === formData.code); // Localidades filtradas por código postal

  // Handler genérico de inputs y selects
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value })); // Actualiza solo el campo modificado
  };

  // Handler de submit del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); // Activar loading
    setMessage(null); // Limpiar mensajes

    try {
      const payload = {
        ...formData,
        number: formData.number ? parseInt(formData.number) : null, // Convertir a número
        town: formData.town?.id > 0 ? formData.town.id : null,       // Enviar solo ID de localidad
        tax_condition: formData.tax_condition ? parseInt(formData.tax_condition) : null,
        document_type: formData.document_type ? parseInt(formData.document_type) : null,
      };

      // Llamada a la API para actualizar el proveedor
      await updateSupplier(supplier.id, payload);

      // Mensaje de éxito y cerrar modal
      onSuccess("Proveedor actualizado correctamente");
      onCancel();
    } catch (err: any) {
      setMessage(err?.message || "Error desconocido"); // Mostrar error
    } finally {
      setLoading(false); // Desactivar loading
    }
  };

  // Mostrar loading o errores de carga de datos externos
  if (loadingTowns || loadingDocuments || loadingTaxCond) return <p>Cargando datos...</p>;
  if (errorTowns || errorDocuments || errorTaxCond) return <p>Error cargando datos</p>;

  // JSX del modal
  return (
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        {/* Header */}
        <div className="modal-header">
          <h5 className="modal-title">Actualizar Proveedor</h5>
        </div>

        {/* Mensajes */}
        {message && <div className="alert alert-info mt-2">{message}</div>}

        {/* Body con formulario */}
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            {/* Ejemplo de campos: Tipo de documento, CUIT, Razón Social */}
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
                  {documents.map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
                </select>
              </div>
              <div className="col-md-3 pe-2">
                <label>CUIT</label>
                <input type="text" name="cuit" value={formData.cuit} onChange={handleChange} className="form-control" />
              </div>
              <div className="col-md-6">
                <label>Razón Social</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" />
              </div>
            </div>

            {/* Aquí podés agregar todos los demás campos como en AddSupplierModal */}

            {/* Footer con botones */}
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
