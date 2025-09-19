import { useState } from 'react';
import DataTable from 'react-data-table-component';
import { SupplierType } from '@features/suppliers/types';
import { getColumns } from '@features/suppliers/components/supplier_columns_component';
import SuppliersExpandedComponent from './supplier_expanded_component';
import '@styles/table_style.css';

interface Props {
  suppliers: SupplierType[];
  onDelete: (supplier: SupplierType) => void; // ahora recibe todo el objeto
  onUpdate: (supplier: SupplierType) => void; // ahora recibe todo el objeto
}

export default function SuppliersTable({
  suppliers,
  onDelete,
  onUpdate,
}: Props) {
  const [filterText, setFilterText] = useState('');

  // Filtrado de proveedores por nombre o CUIT
  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(filterText.toLowerCase()) ||
      s.document_number.includes(filterText)
  );

  // Estilos personalizados
  const customStyles = {
    headCells: {
      style: {
        fontSize: '0.9rem', // tamaño de fuente de encabezados
        fontWeight: 'bold',
      },
    },
    cells: {
      style: {
        fontSize: '0.85rem', // tamaño de fuente de celdas
        whiteSpace: 'nowrap', // evita que botones o texto largo se rompa en varias líneas
      },
    },
  };

  return (
    <div>
      {/* Input de búsqueda */}
      <input
        type="text"
        placeholder="Buscar por nombre o CUIT"
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
        className="form-control mb-2"
      />

      {/* Tabla React */}
      <DataTable
        columns={getColumns({ onDelete, onUpdate })}
        data={filteredSuppliers}
        pagination
        responsive
        highlightOnHover
        fixedHeader
        expandableRows
        expandableRowsComponent={SuppliersExpandedComponent}
        striped
        conditionalRowStyles={[
          {
            when: (row) => !row.is_active,
            style: {
              backgroundColor: '#e0e0e0',
              color: '#999',
              '&:hover': {
                backgroundColor: '#4ab8ff',
              },
            },
          },
          {
            when: (row) => row.is_active,
            style: {
              '&:hover': {
                backgroundColor: '#4ab8ff',
              },
            },
          },
        ]}
        customStyles={customStyles}
      />
    </div>
  );
}
