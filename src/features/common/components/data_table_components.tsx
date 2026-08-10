import { useEffect, useState, useRef, useMemo } from 'react';
import { GenericDataTable } from '@components/datatables/data_table_component';
import type { TableColumn } from 'react-data-table-component';
import type { ConditionalStyles } from 'react-data-table-component';

interface Props<T> {
  data: T[];
  columns: TableColumn<T>[];
  fetchData: (options: {
    limit: number;
    offset: number;
    search: string;
  }) => Promise<{ results: T[]; total: number }>;
  refreshKey: number;
  expandableRowsComponent?: React.ComponentType<{ data: T }>;
  onDelete?: (item: T) => void;
  onUpdate?: (item: T) => void;
  filterPlaceholder?: string;
  enableFilter?: boolean;
  conditionalRowStyles?: ConditionalStyles<T>;
}

export default function DataTableComponents<T>({
  data: initialData,
  columns,
  fetchData,
  refreshKey,
  expandableRowsComponent,
  filterPlaceholder,
  enableFilter = true,
  conditionalRowStyles,
}: Props<T>) {
  const [data, setData] = useState<T[]>(initialData);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(50);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState('');

  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const offset = (page - 1) * perPage;
      const { results, total } = await fetchData({
        limit: perPage,
        offset,
        search: searchText,
      });
      setData(results);
      setTotalRows(total);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      loadData();
    }, 400);

    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [page, perPage, searchText, refreshKey]);

  const handlePageChange = (newPage: number) => setPage(newPage);
  const handlePerRowsChange = (newPerPage: number, newPage: number) => {
    setPerPage(newPerPage);
    setPage(newPage);
  };

  return (
    <>
      <GenericDataTable
        data={data}
        columns={columns}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        onChangePage={handlePageChange}
        onChangeRowsPerPage={handlePerRowsChange}
        expandableRowsComponent={expandableRowsComponent}
        loading={loading}
        enableFilter={enableFilter}
        filterPlaceholder={filterPlaceholder}
        conditionalRowStyles={conditionalRowStyles}
      />
    </>
  );
}
