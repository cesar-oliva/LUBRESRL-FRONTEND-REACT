import { SupplierType } from 'types/supplier_type';

interface ColumnsProps {
  onDelete: (supplier: SupplierType) => void;
  onUpdate: (supplier: SupplierType) => void;
}

export const getColumns = ({ onDelete, onUpdate }: ColumnsProps) => [
  {
    name: '# Documento',
    selector: (row: SupplierType) => row.document_number,
    sortable: true,
    maxWidth: '150px', // ancho mínimo
    center: true,
  },
  {
    name: 'Razón Social',
    selector: (row: SupplierType) => row.name,
    sortable: true,
    minWidth: '150px', // ancho mínimo
    maxWidth: '200px',
    center: true,
  },
  {
    name: 'Condición',
    selector: (row: SupplierType) => row.tax_condition?.name || '-',
    sortable: true,
    minWidth: '80px', // ancho mínimo
    maxWidth: '130px',
    center: true,
  },
  {
    name: 'Domicilio', 
    selector: (row: SupplierType) => row.street + ' ' + row.number,
    minWidth: '150px', // ancho mínimo
    center: true,
  },
  {
    name: 'C.Postal',
    selector: (row: SupplierType) => row.town_detail?.code || '-',
    minWidth: '80px',
    maxWidth: '100px',
    center: true,
    //right: true,
  },
  {
    name: 'Provincia',
    selector: (row: SupplierType) => row.town_detail?.city?.state?.name || '-',
    minWidth: '50px',
    maxWidth: '100px',
    center: true,
  },
  {
    name: 'Localidad',
    selector: (row: SupplierType) => row.town_detail?.city?.name || '-',
    minWidth: '80px',
    center: true,
  },
  {
    name: 'Opciones',
    center: true,
    cell: (row: SupplierType) => (
      <div className="d-flex gap-1">
        {/* Botones de acciones */}
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary me-1"
          onClick={() => onUpdate(row)}
          disabled={!row.is_active}
        >
          <i className="fa-solid fa-ban"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary me-1"
          onClick={() => onUpdate(row)}
          disabled={!row.is_active}
        >
          <i className="fa-solid fa-sack-dollar"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-warning me-1"
          onClick={() => onUpdate(row)}
          disabled={!row.is_active}
        >
          <i className="fa-solid fa-pencil"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onDelete(row)}
          disabled={!row.is_active}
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
