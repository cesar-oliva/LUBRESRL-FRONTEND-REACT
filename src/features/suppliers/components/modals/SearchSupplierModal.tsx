import React, { useState } from "react";

interface Props {
  onCancel: () => void;
  onSearch: (cuit: string) => Promise<{ status: string; message: string }>;
}

export default function SearchSupplierModal({ onCancel, onSearch }: Props) {
  const [cuit, setCuit] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const result = await onSearch(cuit);
      setMessage(result.message);
    } catch (err) {
      setMessage("Ocurrió un error en la búsqueda");
    } finally {
      setLoading(false);
    }
  };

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
        style={{ display: "block", zIndex: 1050 }}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title">Búsqueda de Proveedor</h5>
              <button type="button" className="btn-close" onClick={onCancel}></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <label>Ingrese el CUIT del proveedor:</label>
                <input
                  type="text"
                  className="form-control mb-3"
                  value={cuit}
                  onChange={(e) => setCuit(e.target.value)}
                  minLength={11}
                  maxLength={11}
                  required
                />
                <button type="submit" className="btn btn-outline-secondary w-100" disabled={loading}>
                  {loading ? "Buscando..." : "Buscar"}
                </button>
              </form>

              {message && (
                <div className="alert alert-info mt-3" role="alert">
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}