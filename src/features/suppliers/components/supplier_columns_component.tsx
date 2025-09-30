import { SupplierType } from '@features/suppliers/types';
import type { TableColumn } from 'react-data-table-component';

interface Actions {
  onDelete: (supplier: SupplierType) => void;
  onUpdate: (supplier: SupplierType) => void;
}

export const getColumns = ({
  onDelete,
  onUpdate,
}: Actions): TableColumn<SupplierType>[] => {
  return [
    {
      name: '# Documento',
      selector: (row: SupplierType) => row.document_number,
      sortable: true,
      width: '150px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Razón Social',
      selector: (row: SupplierType) => row.name,
      sortable: true,
      width: '200px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Condición',
      selector: (row: SupplierType) => row.tax_condition?.name || '-',
      sortable: true,
      width: '130px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Domicilio',
      selector: (row: SupplierType) => row.addresses?.[0]?.address?.raw_address,
      width: '250px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Tipo',
      selector: (row: SupplierType) => row.addresses?.[0]?.address_type_display,
      width: '100px',
      style: { textAlign: 'center' },
    },
    // {
    //   name: 'C.Postal',
    //   selector: (row: SupplierType) => row.addresses?.town_detail?.code || '-',

    //   width: '100px',
    //   style: { textAlign: 'center' },
    //   //right: true,
    // },
    // {
    //   name: 'Provincia',
    //   selector: (row: SupplierType) =>
    //     row.town_detail?.city?.state?.name || '-',
    //   width: '100px',
    //   style: { textAlign: 'center' },
    // },
    {
      name: 'Localidad',
      selector: (row: SupplierType) => row.addresses?.[0]?.address?.town_detail?.city?.name || '-',
      width: '125px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Opciones',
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
};
