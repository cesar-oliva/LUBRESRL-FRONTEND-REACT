import React, { useEffect, useState } from 'react';
import { fetchEmployees } from '../apis/employees_api';
import type { EmployeeType } from '../types/employee_type';
import EmployeeTable from '../components/employee_table_component';


const EmployeeListPage: React.FC = () => {
  const [employees, setEmployees] = useState<EmployeeType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchEmployees()
      .then((data) => {
        if (mounted) setEmployees(data);
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setError(err?.message || 'Error al cargar empleados');
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="container mt-3">
      <h2>Empleados</h2>
      {loading && <p>Cargando...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && <EmployeeTable employees={employees} />}
    </div>
  );
};

export default EmployeeListPage;
