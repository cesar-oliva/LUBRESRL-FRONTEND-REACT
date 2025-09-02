
// Props que recibe el modal para mostrar información y acciones
interface DeleteWithholdingModalProps {
  name: string;
  cuit: string;
  onDelete: () => void;
  onCancel: () => void;
}

export default function DeleteWithholdingModal({
  name,    // Nombre del proveedor
  cuit,    // CUIT del proveedor
  onDelete, 
  onCancel,
}: DeleteWithholdingModalProps) {
  return (
    <div className="modal-dialog">
      {/* Contenedor principal del modal */}
      <div className="modal-content">
        {/* Header del modal */}
        <div className="modal-header">
          <h5 className="modal-title">
            <i className="fa-solid fa-exclamation-triangle"></i> Advertencia
          </h5>
          {/* Botón de cierre en la esquina superior derecha */}
          <button
            type="button"
            className="btn-close"
            onClick={onCancel}   // Llama a la función onCancel para cerrar el modal
            aria-label="Close"
          ></button>
        </div>

        {/* Cuerpo del modal */}
        <div className="modal-body">
          {/* Mensaje que indica qué retención se va a eliminar */}
          <p>
            ¿Estás seguro que querés eliminar la retención de{" "}
            <strong>{name}</strong> (CUIT: {cuit})?
          </p>
          {/* Observación: El parámetro `number` no se muestra. Si no se va a usar, puede eliminarse de Props */}
        </div>

        {/* Footer del modal con botones de acción */}
        <div className="modal-footer justify-content-around">
          {/* Botón para cancelar */}
          <button
            type="button"
            className="btn btn-outline-danger col-4 ms-4"
            onClick={onCancel}  // Ejecuta onCancel
          >
            Cancelar
          </button>

          {/* Botón para confirmar eliminación */}
          <button
            type="button"
            className="btn btn-outline-primary col-4 ms-4"
            onClick={onDelete}  // Ejecuta onDelete
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}