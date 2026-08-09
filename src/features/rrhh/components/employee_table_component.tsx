import React from 'react';
import type { EmployeeType } from '@features/rrhh/types/employee_type';

type Props = {
  employees: EmployeeType[];
};

export const EmployeeTable: React.FC<Props> = ({ employees }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>DNI</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Activo</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.first_name}</td>
              <td>{e.last_name}</td>
              <td>{e.document_number ?? '-'}</td>
              <td>{e.email ?? '-'}</td>
              <td>{e.phone ?? '-'}</td>
              <td>{e.active ? 'Sí' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
