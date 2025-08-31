import React, { useState, useEffect } from "react";

interface RetentionData {
  cuit: string;
  company: string;
  number: string;
  receipt: string;
  amount: string;
  base: string;
  tax: string;
  total: string;
}

interface UpdateWithholdingModalProps {
  initialData: RetentionData;
  onUpdate: (data: RetentionData) => void;
  onCancel: () => void;
}

export default function UpdateWithholdingModal({
  initialData,
  onUpdate,
  onCancel,
}: UpdateWithholdingModalProps) {
  const [formData, setFormData] = useState<RetentionData>({
    cuit: "",
    company: "",
    number: "",
    receipt: "",
    amount: "",
    base: "",
    tax: "",
    total: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  // Calcular automáticamente el total a retener
  useEffect(() => {
    const amountNum = parseFloat(formData.amount || "0");
    const baseNum = parseFloat(formData.base || "0");
    const taxRate = parseFloat(formData.tax || "0");
    const calculatedTotal = (baseNum * taxRate / 100).toFixed(2);
    setFormData((prev) => ({ ...prev, total: calculatedTotal }));
  }, [formData.base, formData.tax]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Actualizar Retención</h5>
        </div>
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            {/* Detalle de Cliente */}
            <label><strong>Detalle de Cliente</strong></label>
            <div className="form-row py-2 d-flex">
              <div className="col-md-4 mb-3 pe-2">
                <label>Cuit</label>
                <input
                  type="text"
                  name="cuit"
                  className="form-control"
                  value={formData.cuit}
                  readOnly
                />
              </div>
              <div className="col-md-8 mb-3">
                <label>Razón Social</label>
                <input
                  type="text"
                  name="company"
                  className="form-control"
                  value={formData.company}
                  readOnly
                />
              </div>
            </div>

            {/* Detalle de Operación */}
            <label><strong>Detalle de Operación</strong></label>
            <div className="form-row d-flex">
              <div className="col-md-6 mb-3 pe-2">
                <label>Número</label>
                <input
                  type="text"
                  name="number"
                  className="form-control"
                  value={formData.number}
                  readOnly
                />
              </div>
              <div className="col-md-6 mb-3 pe-2">
                <label>Comprobante de Origen</label>
                <input
                  type="number"
                  name="receipt"
                  className="form-control"
                  value={formData.receipt}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row py-2 d-flex">
              <div className="col-md-6 mb-3 pe-2">
                <label>Monto</label>
                <input
                  type="number"
                  step="any"
                  name="amount"
                  className="form-control"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6 mb-3 pe-2">
                <label>Base de Cálculo</label>
                <input
                  type="number"
                  step="any"
                  name="base"
                  className="form-control"
                  value={formData.base}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row py-2 d-flex">
              <div className="col-md-6 mb-3 pe-2">
                <label>Alícuota (%)</label>
                <input
                  type="number"
                  step="any"
                  name="tax"
                  className="form-control"
                  value={formData.tax}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6 mb-3 pe-2">
                <label>Importe a Retener</label>
                <input
                  type="number"
                  step="any"
                  name="total"
                  className="form-control"
                  value={formData.total}
                  readOnly
                />
              </div>
            </div>

            <div className="row py-2 justify-content-around">
              <button
                type="button"
                className="btn btn-outline-danger col-4"
                onClick={onCancel}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-outline-primary col-4 ms-4"
              >
                Actualizar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}