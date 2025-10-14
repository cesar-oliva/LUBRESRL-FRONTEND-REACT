import BaseModal from '@components/modals/base_modal';

interface DeleteSupplierModalProps {
  name: string;
  cuit: string;
  onDelete: () => void;
  onCancel: () => void;
}

export default function DeleteSupplierModal({
  name, // Nombre del proveedor
  cuit, // CUIT del proveedor
  onDelete,
  onCancel,
}: DeleteSupplierModalProps) {
  return (
    <BaseModal title="Eliminar Proveedor" onCancel={onCancel}>
      <p>
        ¿Estás seguro que querés eliminar al proveedor <strong>{name}</strong>{' '}
        (CUIT: <strong>{cuit}</strong>)?
      </p>

      <div className="d-flex justify-content-between mt-4">
        <button
          type="button"
          className="btn btn-outline-danger col-5"
          onClick={onCancel}
        >
          Cancelar
        </button>
        <button
          type="button"
          className="btn btn-outline-primary col-5"
          onClick={onDelete}
        >
          Eliminar
        </button>
      </div>
    </BaseModal>
  );
}
