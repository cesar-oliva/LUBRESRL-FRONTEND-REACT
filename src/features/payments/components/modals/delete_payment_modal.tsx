// Props que recibe el modal para mostrar información y acciones
interface DeleteSupplierModalProps {
  id: number;
  razon_social: string;
  onDelete: () => void;
  onCancel: () => void;
}

export default function DeleteSupplierModal({
  id,
  razon_social,
  onDelete,
  onCancel,
}: DeleteSupplierModalProps) {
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
              <h5 className="modal-title">Eliminar Proveedor</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancel}
                aria-label="Close"
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              <p>
                ¿Estás seguro que querés eliminar el pago de{' '}
                <strong>{razon_social}</strong> (ID: {id})?
              </p>
            </div>
            <div className="modal-footer justify-content-around">
              {/* Botón para cancelar */}
              <button
                type="button"
                className="btn btn-outline-danger col-4 ms-4"
                onClick={onCancel} // Ejecuta onCancel
              >
                Cancelar
              </button>

              {/* Botón para confirmar eliminación */}
              <button
                type="button"
                className="btn btn-outline-primary col-4 ms-4"
                onClick={onDelete} // Ejecuta onDelete
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
