import { SupplierType } from 'types/supplier_type';

interface ColumnsProps {
  onDelete: (supplier: SupplierType) => void;
}

export const getColumns = ({ onDelete }: ColumnsProps) => [
  { name: "CUIT", selector: (row: SupplierType) => row.cuit, sortable: true },
  { name: "Razón Social", selector: (row: SupplierType) => row.name, sortable: true },
  { name: "Condición Tributaria", selector: (row: SupplierType) => row.tax_condition?.name || "-", sortable: true },
  { name: "Domicilio", selector: (row: SupplierType) => row.street+""+row.number  },
  // { name: "No.", selector: (row: SupplierType) => row.number },
  { name: "Código Postal", selector: (row: SupplierType) => row.town?.code || "-" },
  { name: "Provincia", selector: (row: SupplierType) => row.town?.city?.name || "-" },
  { name: "Localidad", selector: (row: SupplierType) => row.town?.name || "-" },
  // { name: "Contacto", selector: (row: SupplierType) => row.contact_person },
  // { name: "Teléfono", selector: (row: SupplierType) => row.phone },
  // { name: "Email", selector: (row: SupplierType) => row.email },
  // { name: "Website", selector: (row: SupplierType) => row.website },
  // { name: "Actualizado", selector: (row: SupplierType) => row.date_updated },
  // { name: "Estado", selector: (row: SupplierType) => row.is_active ? "Activo" : "Inactivo" },
  {
    name: "Opciones",
    cell: (row: SupplierType) => (
      <>
        {/* Botones de acciones */}
        <button
          type="button"
          className="btn btn-sm btn-outline-info me-1"
          data-bs-toggle="modal"
          data-bs-target="#createRetention"
          disabled={!row.is_active}
        >
          <i className="fa-solid fa-file-pdf"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-warning me-1"
          data-bs-toggle="modal"
          data-bs-target="#updateRetention"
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
      </>
    )
  }
];