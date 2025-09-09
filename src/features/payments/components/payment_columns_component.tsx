import { PaymentType } from 'types/payment_type';

interface ColumnsProps {
  onDelete: (payment: PaymentType) => void;
}

export const getColumns = ({ onDelete }: ColumnsProps) => [
  {
    name: '# Document',
    selector: (row: PaymentType) => row.supplier?.document_number,
    sortable: true,
  },
  {
    name: 'Razón Social',
    selector: (row: PaymentType) => row.supplier?.name,
    sortable: true,
  },
  {
    name: 'Condición Tributaria',
    selector: (row: PaymentType) => row.supplier?.tax_condition?.name || '-',
    sortable: true,
  },
  {
    name: 'Fecha de emisión',
    selector: (row: PaymentType) => row.issue_date,
  },

  {
    name: 'Número',
    selector: (row: PaymentType) => row.voucher_number || '-',
  },
  {
    name: 'Tipo de recibo',
    selector: (row: PaymentType) => row.receipt_type?.name || '-',
  },
  {
    name: 'Tipo de Letra',
    selector: (row: PaymentType) => row.letter_type?.id || '-',
  },
  // { name: "Contacto", selector: (row: SupplierType) => row.contact_person },
  // { name: "Teléfono", selector: (row: SupplierType) => row.phone },
  // { name: "Email", selector: (row: SupplierType) => row.email },
  // { name: "Website", selector: (row: SupplierType) => row.website },
  // { name: "Actualizado", selector: (row: SupplierType) => row.date_updated },
  // { name: "Estado", selector: (row: SupplierType) => row.is_active ? "Activo" : "Inactivo" },
  {
    name: 'Opciones',
    cell: (row: PaymentType) => (
      <>
        {/* Botones de acciones */}
        <button
          type="button"
          className="btn btn-sm btn-outline-info me-1"
          data-bs-toggle="modal"
          data-bs-target="#createRetention"
          disabled={!row.is_processed}
        >
          <i className="fa-solid fa-file-pdf"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-warning me-1"
          data-bs-toggle="modal"
          data-bs-target="#updateRetention"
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
      </>
    ),
  },
];
