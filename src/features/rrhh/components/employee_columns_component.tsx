import type { EmployeeType } from '@features/rrhh/types/employee_type';
import type { TableColumn } from 'react-data-table-component';

interface Actions {
  onDelete?: (employee: EmployeeType) => void;
  onUpdate?: (employee: EmployeeType) => void;
}

export const getColumns = ({ onDelete, onUpdate }: Actions): TableColumn<EmployeeType>[] => {
  return [
    {
      name: 'CUIL',
      selector: (row: EmployeeType) => row.cuil || '-',
      sortable: true,
      width: '160px',
      style: { textAlign: 'center' },
    },
    {
      name: 'DNI',
      selector: (row: EmployeeType) => row.id || row.dni || '-',
      sortable: true,
      width: '120px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Nombre',
      selector: (row: EmployeeType) => row.first_name || '-',
      sortable: true,
      width: '180px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Apellido',
      selector: (row: EmployeeType) => row.last_name || '-',
      sortable: true,
      width: '180px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Email',
      selector: (row: EmployeeType) => row.email || '-',
      width: '210px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Teléfono',
      selector: (row: EmployeeType) => row.phone || '-',
      width: '150px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Género',
      selector: (row: EmployeeType) => row.gender?.description || row.gender || '-',
      width: '140px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Activo',
      selector: (row: EmployeeType) => (row.is_active ? 'Sí' : 'No'),
      sortable: true,
      width: '120px',
      style: { textAlign: 'center' },
    },
    {
      name: 'Opciones',
      cell: (row: EmployeeType) => (
        <div className="d-flex gap-1 justify-content-center">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => onUpdate?.(row)}
            disabled={!onUpdate}
          >
            <i className="fa-solid fa-pen"></i>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete?.(row)}
            disabled={!onDelete}
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      style: {
        textAlign: 'center',
      },
    },
  ];
};
