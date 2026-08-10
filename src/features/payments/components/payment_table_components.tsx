import { useMemo } from 'react';
import DataTableComponents from '@features/common/components/data_table_components';
import { getColumns } from '@features/payments/components/payment_columns_component';
import PaymentsExpandedComponent from './payment_expanded_component';
import { PaymentType } from '@features/payments/types';
import { usePaymentApi } from '@features/payments/apis/payment_api';

interface Props {
  onDelete: (payment: PaymentType) => void;
  onUpdate: (payment: PaymentType) => void;
  refreshKey: number;
}

export default function PaymentsTable({ onDelete, onUpdate, refreshKey }: Props) {
  const { fetchPaginatedPayments } = usePaymentApi();

  const columns = useMemo(
    () => getColumns({ onDelete, onUpdate }),
    [onDelete, onUpdate]
  );

  const fetchData = async ({ limit, offset, search }: { limit: number; offset: number; search: string }) => {
    const { results, total } = await fetchPaginatedPayments({
      limit,
      offset,
      search,
    });
    return { results, total };
  };

  return (
    <DataTableComponents
      data={[]}
      columns={columns}
      fetchData={fetchData}
      refreshKey={refreshKey}
      expandableRowsComponent={PaymentsExpandedComponent}
      filterPlaceholder="Buscar por nombre o CUIT"
      enableFilter
    />
  );
}
