import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { PaymentType } from 'types/payment_type';
import { getColumns } from '@features/payments/components/payment_columns_component';
import ExpandedComponent from './payment_expanded_component';

interface Props {
  payments: PaymentType[];
  onDelete: (payment: PaymentType) => void; // ahora recibe todo el objeto
}

export default function PaymentsTable({ payments, onDelete }: Props) {
  const [filterText, setFilterText] = useState('');

  // Filtrado de pagos por nombre o CUIT
  const filteredPayments = payments.filter(
    (s) => s.supplier.document_number || s.voucher_number.includes(filterText)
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
        columns={getColumns({ onDelete })}
        data={filteredPayments}
        pagination
        responsive
        highlightOnHover
        fixedHeader
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        striped
        conditionalRowStyles={[
          {
            when: (row) => !row.is_processed,
            style: (row) => ({
              backgroundColor: '#ffb3b3', // rojo claro
              color: '#999', // texto gris
              '&:hover': {
                backgroundColor: '#ffb3b3',
              },
            }),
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
