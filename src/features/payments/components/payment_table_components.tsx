import { useEffect, useState, useRef, useMemo } from 'react';
import { GenericDataTable } from '@components/datatables/data_table_component';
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
  const { fetchPaginatedPayments } = usePaymentApi()

  const [data, setData] = useState<PaymentType[]>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [perPage, setPerPage] = useState(50);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState('');

  const searchTimeout = useRef<NodeJS.Timeout | null>(null);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const offset = (page - 1) * perPage;
      const { results, total } = await fetchPaginatedPayments({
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
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      fetchPayments();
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
        expandableRowsComponent={PaymentsExpandedComponent}
        loading={loading}
        enableFilter={false}
      />
    </>
  );
}
