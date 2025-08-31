import React, { useState } from "react";

interface ViewRetentionModalProps {
  url: string; // URL del PDF generado por el backend
  onClose: () => void;
}

export default function ViewPdfWithholdingModal({ url, onClose }: ViewRetentionModalProps) {
  const [loading, setLoading] = useState(true);

  const handleLoad = () => {
    setLoading(false);
  };

  return (
    <div className="modal-dialog modal-xl">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Visualizar Retención</h5>
          <button type="button" className="btn-close" onClick={onClose}></button>
        </div>
        <div className="modal-body" style={{ height: "80vh" }}>
          {loading && <p>Cargando documento...</p>}
          <iframe
            src={url}
            title="Retención PDF"
            width="100%"
            height="100%"
            onLoad={handleLoad}
            style={{ border: "none" }}
          />
        </div>
        <div className="modal-footer justify-content-around">
          <button
            type="button"
            className="btn btn-outline-danger col-4"
            onClick={onClose}
          >
            Cerrar
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-success col-4 ms-4"
          >
            Descargar PDF
          </a>
        </div>
      </div>
    </div>
  );
}