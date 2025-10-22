import { SupplierType } from '@features/suppliers/types';
import type { TableColumn } from 'react-data-table-component';
import { useCallback } from 'react';

interface Actions {
  onDelete: (supplier: SupplierType) => void;
  onUpdate: (supplier: SupplierType) => void;
}

// Este tipo evita reevaluaciones innecesarias en cada fila
const renderAddress = (supplier: SupplierType) =>
  supplier.addresses_details?.[0]?.address?.raw_address ?? '-';

const renderAddressType = (supplier: SupplierType) =>
  supplier.addresses_details?.[0]?.address_type?.name ?? '-';

const renderTown = (supplier: SupplierType) =>
  supplier.addresses_details?.[0]?.address?.town?.name ?? '-';

export const getColumns = ({
  onDelete,
  onUpdate,
}: Actions): TableColumn<SupplierType>[] => {
  // Reutilizamos handlers para evitar funciones inline por fila
  const handleUpdate = (supplier: SupplierType) => () => onUpdate(supplier);
  const handleDelete = (supplier: SupplierType) => () => onDelete(supplier);

  return [
    {
      name: '# Cuit',
      selector: (row) => row.document_number,
      sortable: true,
      width: '120px',
      style: { textAlign: 'center' },
      conditionalCellStyles: [
        {
          when: row => !row.is_active,
          style: {
            color: '#999',            // texto gris
            backgroundColor: '#fab6bd', // fondo gris claro
            fontStyle: 'italic'
          }
        }
      ]
    },
    {
      name: 'Razón Social',
      selector: (row) => row.name,
      sortable: true,
      width: '200px',
      style: { textAlign: 'center' },
      conditionalCellStyles: [
        {
          when: row => !row.is_active,
          style: {
            color: '#999',            // texto gris
            backgroundColor: '#fab6bd', // fondo gris claro
            fontStyle: 'italic'
          }
        }
      ]
    },
    {
      name: 'Condición',
      selector: (row) => row.tax_condition_choice?.name ?? '-',
      sortable: true,
      width: '120px',
      style: { textAlign: 'center' },
      conditionalCellStyles: [
        {
          when: row => !row.is_active,
          style: {
            color: '#999',            // texto gris
            backgroundColor: '#fab6bd', // fondo gris claro
            fontStyle: 'italic'
          }
        }
      ]
    },
    {
      name: 'Domicilio',
      selector: renderAddress,
      width: '250px',
      style: { textAlign: 'center' },
      conditionalCellStyles: [
        {
          when: row => !row.is_active,
          style: {
            color: '#999',            // texto gris
            backgroundColor: '#fab6bd', // fondo gris claro
            fontStyle: 'italic'
          }
        }
      ]
    },
    {
      name: 'Tipo',
      selector: renderAddressType,
      width: '80px',
      style: { textAlign: 'center' },
      conditionalCellStyles: [
        {
          when: row => !row.is_active,
          style: {
            color: '#999',            // texto gris
            backgroundColor: '#fab6bd', // fondo gris claro
            fontStyle: 'italic'
          }
        }
      ]
    },
    {
      name: 'Localidad',
      selector: renderTown,
      width: '190px',
      style: { textAlign: 'center' },
      conditionalCellStyles: [
        {
          when: row => !row.is_active,
          style: {
            color: '#999',            // texto gris
            backgroundColor: '#fab6bd', // fondo gris claro
            fontStyle: 'italic'
          }
        }
      ]
    },
    {
      name: 'Opciones',
      cell: (row) => (
        <div className="d-flex gap-1 justify-content-center">
          <ActionButton
            icon="fa-ban"
            className="btn-outline-secondary"
            disabled={!row.is_active}
            onClick={handleUpdate(row)}
          />
          <ActionButton
            icon="fa-sack-dollar"
            className="btn-outline-primary"
            disabled={!row.is_active}
            onClick={handleUpdate(row)}
          />
          <ActionButton
            icon="fa-pencil"
            className="btn-outline-warning"
            disabled={!row.is_active}
            onClick={handleUpdate(row)}
          />
          <ActionButton
            icon="fa-trash"
            className="btn-outline-danger"
            disabled={!row.is_active}
            onClick={handleDelete(row)}
          />
        </div>
      ),
      style: {
        textAlign: 'center',
      },
      conditionalCellStyles: [
        {
          when: row => !row.is_active,
          style: {
            color: '#999',            // texto gris
            backgroundColor: '#fab6bd', // fondo gris claro
            fontStyle: 'italic'
          }
        }
      ]
    },
  ];
};

// Subcomponente reutilizable para reducir el trabajo del render
function ActionButton({
  icon,
  className,
  onClick,
  disabled,
}: {
  icon: string;
  className?: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className={`btn btn-sm ${className} me-1`}
      onClick={onClick}
      disabled={disabled}
    >
      <i className={`fa-solid ${icon}`}></i>
    </button>
  );
}
