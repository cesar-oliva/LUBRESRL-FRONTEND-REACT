import { useMemo } from 'react';
import DataTableComponents from '@features/common/components/data_table_components';
import { getColumns } from '@features/suppliers/components/supplier_columns_component';
import SuppliersExpandedComponent from '@features/suppliers/components/supplier_expanded_component';
import { SupplierType } from '@features/suppliers/types';
import { useSupplierApi } from '@features/suppliers/apis/supplier_api';

interface Props {
  onDelete: (supplier: SupplierType) => void;
  onUpdate: (supplier: SupplierType) => void;
  refreshKey: number;
}

export default function SuppliersTable({ onDelete, onUpdate, refreshKey }: Props) {
  const { fetchPaginatedSuppliers } = useSupplierApi();

  const columns = useMemo(
    () => getColumns({ onDelete, onUpdate }),
    [onDelete, onUpdate]
  );

  const fetchData = async ({ limit, offset, search }: { limit: number; offset: number; search: string }) => {
    const { results, total } = await fetchPaginatedSuppliers({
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
      expandableRowsComponent={SuppliersExpandedComponent}
      filterPlaceholder="Buscar por nombre o CUIT"
      enableFilter
    />
  );
}

