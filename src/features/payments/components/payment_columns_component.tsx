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
      name: '# Id',
      selector: (row: PaymentType) => row.id,
      sortable: true,
      width: '150px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Documento',
      selector: (row: PaymentType) => row.supplier.document_number,
      sortable: true,
      width: '200px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Condición',
      selector: (row: PaymentType) => row.letter_type || '-',
      sortable: true,
      width: '130px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Domicilio',
      selector: (row: PaymentType) => row.issue_date + ' ' + row.letter_type,
      width: '150px',
      style: { textAlign: 'center' },
    },
    {
      name: 'C.Postal',
      selector: (row: PaymentType) => row.amount || '-',

      width: '100px',
      style: { textAlign: 'center' },
      //right: true,
    },
    {
      name: 'Provincia',
      selector: (row: PaymentType) =>
        row.is_processed || '-',
      width: '100px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Localidad',
      selector: (row: PaymentType) => row.taxable_base || '-',
      width: '125px',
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
            <i className="fa-solid fa-ban"></i>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary me-1"
            onClick={() => onUpdate(row)}
            disabled={!row.is_processed}
          >
            <i className="fa-solid fa-sack-dollar"></i>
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
