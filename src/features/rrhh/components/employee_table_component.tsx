import { useMemo } from 'react';
import DataTableComponents from '@features/common/components/data_table_components';
import { getColumns } from './employee_columns_component';
import EmployeeExpandedComponent from './employee_expanded_component';
import type { EmployeeType } from '@features/rrhh/types/employee_type';
import { fetchEmployees } from '../apis/employees_api';

export const EmployeeTable: React.FC = () => {
  const columns = useMemo(() => getColumns({}), []);

  const fetchData = async ({ limit, offset, search }: { limit: number; offset: number; search: string }) => {
    const employees = await fetchEmployees();
    const filtered = employees.filter((employee) => {
      const searchValue = search?.trim().toLowerCase();
      if (!searchValue) return true;

      const searchableValues = [
        employee.first_name,
        employee.last_name,
        employee.full_name,
        employee.cuil,
        employee.dni,
        employee.email,
        employee.phone,
      ];

      return searchableValues
        .filter(Boolean)
        .some((value) =>
          value
            ?.toString()
            .toLowerCase()
            .includes(searchValue)
        );
    });

    return {
      results: filtered.slice(offset, offset + limit),
      total: filtered.length,
    };
  };

  return (
    <DataTableComponents
      data={[]}
      columns={columns}
      fetchData={fetchData}
      refreshKey={0}
      expandableRowsComponent={EmployeeExpandedComponent}
      filterPlaceholder="Buscar por nombre, apellido, CUIL o DNI"
      enableFilter
    />
  );
};

export default EmployeeTable;
