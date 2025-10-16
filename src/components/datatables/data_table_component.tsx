import { useState } from 'react';
import DataTable, { TableColumn, ConditionalStyles } from 'react-data-table-component';
import '@styles/table_style.css';

interface GenericDataTableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  filterFunction?: (item: T, filterText: string) => boolean;
  expandableRowsComponent?: React.ComponentType<{ data: T }>;
  conditionalRowStyles?: ConditionalStyles<T>;
  onFilterChange?: (text: string) => void;
  filterPlaceholder?: string;
  customStyles?: any;
  enableFilter?: boolean;
}

export function GenericDataTable<T>({
  data,
  columns,
  filterFunction,
  expandableRowsComponent,
  conditionalRowStyles,
  onFilterChange,
  filterPlaceholder = 'Buscar...',
  customStyles,
  enableFilter = true,
}: DataTableProps<T>) {
  const [filterText, setFilterText] = useState('');

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFilterText(value);
    if (onFilterChange) onFilterChange(value);
  };

  const filteredData = filterFunction
    ? data.filter((item) => filterFunction(item, filterText))
    : data;

  return (
    <div>
      {enableFilter && (
        <input
          type="text"
          placeholder={filterPlaceholder}
          value={filterText}
          onChange={handleFilterChange}
          className="form-control mb-2"
        />
      )}
      <DataTable
        columns={columns}
        data={filteredData}
        pagination
        responsive
        highlightOnHover
        fixedHeader
        expandableRows={!!expandableRowsComponent}
        expandableRowsComponent={expandableRowsComponent}
        striped
        conditionalRowStyles={conditionalRowStyles}
        customStyles={customStyles}
      />
    </div>
  );
}
