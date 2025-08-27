import React from "react";

interface Props {
  message: string;
  onCancel: () => void;
  onDelete: () => void;
}

export default function DeleteSupplierModal({ message, onCancel, onDelete }: Props) {
  return (
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">
            <i className="fa-solid fa-exclamation-triangle"></i> Advertencia
          </h5>
          <button type="button" className="btn-close" onClick={onCancel}></button>
        </div>
        <div className="modal-body">
          <p>{message}</p>
        </div>
        <div className="modal-footer justify-content-around">
          <button type="button" className="btn btn-outline-danger col-4 ms-4" onClick={onCancel}>
            Cancelar
          </button>
          <button type="button" className="btn btn-outline-primary col-4 ms-4" onClick={onDelete}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}