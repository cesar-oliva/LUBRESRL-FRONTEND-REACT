import React, { useState } from "react";

interface DownloadWithholdingModalProps {
  onDownload: (month: string, year: string) => void;
  onCancel: () => void;
}

export default function DownloadWithholdingModal({
  onDownload,
  onCancel,
}: DownloadWithholdingModalProps) {
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!month || !year) {
      alert("Por favor, seleccione mes y año");
      return;
    }
    onDownload(month, year);
  };

  return (
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Descargar Reportes Retenciones</h5>
          <button
            type="button"
            className="btn-close"
            onClick={onCancel}
            aria-label="Close"
          ></button>
        </div>
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <label className="col-md-6">Periodo de Reporte</label>
            <div className="form-row d-flex">
              <div className="col-md-6 mb-3 pe-2 py-2">
                <select
                  className="form-select"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Mes
                  </option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {new Date(0, i).toLocaleString("es-AR", { month: "long" })}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6 mb-3 pe-2 py-2">
                <select
                  className="form-select"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Año
                  </option>
                  {Array.from({ length: 10 }, (_, i) => 2023 + i).map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="row justify-content-around mt-3">
              <button
                type="button"
                className="btn btn-outline-danger col-4 ms-4"
                onClick={onCancel}
              >
                Cancelar
              </button>
              <button
                type="submit"
                id="btn-download"
                className="btn btn-outline-success col-4 ms-4"
              >
                Descargar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}