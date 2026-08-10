import PageHeader from '@features/common/components/page_header_component';
import EmployeeTable from '../components/employee_table_component';

const EmployeeListPage: React.FC = () => {
  return (
    <div className="container-fluid mt-4">
      <PageHeader title="Empleados" />
      <div className="card">
        <div className="card-body">
          <EmployeeTable />
        </div>
      </div>
    </div>
  );
};

export default EmployeeListPage;
