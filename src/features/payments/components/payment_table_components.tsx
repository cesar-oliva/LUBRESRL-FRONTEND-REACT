import { useState } from 'react';
import DataTable from 'react-data-table-component';
import { PaymentType } from '@features/payments/types';
import { getColumns } from '@features/payments/components/payment_columns_component';
import PaymentsExpandedComponent from './payment_expanded_component';
import '@styles/table_style.css';

interface Props {
  payments: PaymentType[];
  onDelete: (payment: PaymentType) => void; // ahora recibe todo el objeto
  onUpdate: (payment: PaymentType) => void; // ahora recibe todo el objeto
}

export default function PaymentsTable({
  payments,
  onDelete,
  onUpdate,
}: Props) {
  const [filterText, setFilterText] = useState('');

  // Filtrado de proveedores por nombre o CUIT
  const filteredPayments = payments.filter(
    (s) =>
      s.supplier.document_number.toLowerCase().includes(filterText.toLowerCase()) ||
      s.voucher_number.includes(filterText)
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
        data={filteredPayments}
        pagination
        responsive
        highlightOnHover
        fixedHeader
        expandableRows
        expandableRowsComponent={PaymentsExpandedComponent}
        striped
        conditionalRowStyles={[
          {
            when: (row) => !row.is_processed,
            style: {
              backgroundColor: '#ffb3b3',
              color: '#999',
              '&:hover': {
                backgroundColor: '#ffb3b3',
              },
            },
          },
          {
            when: (row) => row.is_processed,
            style: {
              '&:hover': {
                backgroundColor: '#B8876E',
              },
            },
          },
        ]}
        customStyles={customStyles}
      />
    </div>
  );
}
