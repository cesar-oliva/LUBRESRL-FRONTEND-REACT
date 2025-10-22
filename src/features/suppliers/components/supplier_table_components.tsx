import { useEffect, useState, useRef, useMemo  } from 'react';
import { GenericDataTable } from '@components/datatables/data_table_component';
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

  const [data, setData] = useState<SupplierType[]>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(50);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState('');

  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const offset = (page - 1) * perPage;
      const { results, total } = await fetchPaginatedSuppliers({
        limit: perPage,
        offset,
        search: searchText,
      });
      setData(results);
      setTotalRows(total);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Debounce manual
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      fetchSuppliers();
    }, 400);
  }, [page, perPage, searchText, refreshKey]);

  const handlePageChange = (newPage: number) => setPage(newPage);
  const handlePerRowsChange = (newPerPage: number, newPage: number) => {
    setPerPage(newPerPage);
    setPage(newPage);
  };

  const columns = useMemo(() => getColumns({ onDelete, onUpdate }), [onDelete, onUpdate]);
  
  return (
    <>
      <input
        type="text"
        placeholder="Buscar por nombre o CUIT"
        className="form-control mb-2"
        value={searchText}
        onChange={(e) => {
          setSearchText(e.target.value);
          setPage(1);
        }}
      />

      <GenericDataTable
        data={data}
        columns={columns} 
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        onChangePage={handlePageChange}
        onChangeRowsPerPage={handlePerRowsChange}
        expandableRowsComponent={SuppliersExpandedComponent}
        loading={loading}
        enableFilter={false}
      />
    </>
  );
}

