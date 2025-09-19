import { PaymentType } from '@features/payments/types';
import type { TableColumn } from 'react-data-table-component';

interface Actions {
  onDelete: (payment: PaymentType) => void;
  onUpdate: (payment: PaymentType) => void;
}

export const getColumns = ({
  onDelete,
  onUpdate,
}: Actions): TableColumn<PaymentType>[] => {
  return [
    {
      name: 'Fecha',
      selector: (row: PaymentType) => row.issue_date || '-',
      width: '150px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Documento',
      selector: (row: PaymentType) => row.receipt_type || '-',
      width: '150px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Número',
      selector: (row: PaymentType) => row.voucher_number || '-',
      width: '100px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Cuit',
      selector: (row: PaymentType) => row.document_number,
      sortable: true,
      width: '120px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Razón Social',
      selector: (row: PaymentType) => row.razon_social,
      sortable: true,
      width: '190px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Monto Total',
      selector: (row: PaymentType) => 
      `$ ${new Intl.NumberFormat('es-AR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      }).format(row.amount)}`,
      width: '130px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Base Imponible',
      selector: (row: PaymentType) => 
        `$ ${new Intl.NumberFormat('es-AR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      }).format(row.taxable_base)}`,
      width: '140px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Opciones',
      cell: (row: PaymentType) => (
        <div className="d-flex gap-1">
          {/* Botones de acciones */}
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary me-1"
            onClick={() => onUpdate(row)}
            disabled={!row.is_processed}
          >
            <i className="fa-solid fa-file-pdf"></i>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-warning me-1"
            onClick={() => onUpdate(row)}
            disabled={!row.is_processed}
          >
            <i className="fa-solid fa-pencil"></i>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(row)}
            disabled={!row.is_processed}
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      ),
      style: {
        textAlign: 'center',
      },
    },
  ];
};
