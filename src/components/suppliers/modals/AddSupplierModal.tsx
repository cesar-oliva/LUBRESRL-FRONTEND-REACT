import React, { useState } from "react";

interface SupplierFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: any;
}

export default function SupplierModal({ onSubmit, onCancel, initialData }: SupplierFormProps) {
  const [formData, setFormData] = useState({
    document_type: initialData?.document_type || "80",
    cuit: initialData?.cuit || "",
    supplier: initialData?.supplier || "",
    street: initialData?.street || "",
    number: initialData?.number || "",
    zip: initialData?.zip || "",
    town: initialData?.town || "",
    state: initialData?.state || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Crear Proveedor</h5>
        </div>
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
                  <option disabled>Tipo</option>
                  <option value="80">CUIT</option>
                  <option value="87" disabled>CDI</option>
                  <option value="91" disabled>CI EXTRANJERA</option>
                  <option value="94" disabled>PASAPORTE</option>
                  <option value="96" disabled>DNI</option>
                  <option value="99" disabled>OTRO</option>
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
                <label>Razon Social</label>
                <input
                  type="text"
                  name="supplier"
                  maxLength={40}
                  className="form-control"
                  value={formData.supplier}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row mb-3">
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
              <div className="col-md-3 pe-2">
                <label>Numero</label>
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
              <div className="col-md-3">
                <label>Codigo Postal</label>
                <input
                  type="text"
                  name="zip"
                  maxLength={8}
                  className="form-control"
                  value={formData.zip}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-6 pe-2">
                <label>Localidad</label>
                <input
                  type="text"
                  name="town"
                  maxLength={15}
                  className="form-control"
                  value={formData.town}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label>Provincia</label>
                <input
                  type="text"
                  name="state"
                  maxLength={15}
                  className="form-control"
                  value={formData.state}
                  onChange={handleChange}
                  required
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