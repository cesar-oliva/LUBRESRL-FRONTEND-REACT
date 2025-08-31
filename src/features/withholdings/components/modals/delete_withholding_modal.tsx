import React from "react";

interface DeleteWithholdingModalProps {
  number: string;
  name: string;
  cuit: string;
  date: string;
  onDelete: () => void;
  onCancel: () => void;
}

export default function DeleteWithholdingModal({
  number,
  name,
  cuit,
  date,
  onDelete,
  onCancel,
}: DeleteWithholdingModalProps) {
  return (
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">
            <i className="fa-solid fa-exclamation-triangle"></i> Advertencia
          </h5>
          <button
            type="button"
            className="btn-close"
            onClick={onCancel}
            aria-label="Close"
          ></button>
        </div>
        <div className="modal-body">
          <p>
            ¿Estás seguro que querés eliminar la retención de{" "}
            <strong>{name}</strong> (CUIT: {cuit}) con fecha {date}?
          </p>
        </div>
        <div className="modal-footer justify-content-around">
          <button
            type="button"
            className="btn btn-outline-danger col-4 ms-4"
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="btn btn-outline-primary col-4 ms-4"
            onClick={onDelete}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}