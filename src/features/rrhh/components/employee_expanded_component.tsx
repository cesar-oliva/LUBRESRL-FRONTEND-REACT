import type { EmployeeType } from '@features/rrhh/types/employee_type';
import '@styles/expanded_style.css';

interface ExpandedComponentProps {
  data: EmployeeType;
}

export default function EmployeeExpandedComponent({
  data,
}: ExpandedComponentProps) {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <div className="row gy-3">
          <div className="col-md-6">
            <p className="mb-1">
              <strong>CUIL:</strong> {data.cuil || '-'}
            </p>
            <p className="mb-1">
              <strong>DNI:</strong> {data.dni || data.id || '-'}
            </p>
            <p className="mb-1">
              <strong>Nombre:</strong> {data.first_name || '-'}
            </p>
            <p className="mb-1">
              <strong>Apellido:</strong> {data.last_name || '-'}
            </p>
          </div>

          <div className="col-md-6">
            <p className="mb-1">
              <strong>Email:</strong> {data.email || '-'}
            </p>
            <p className="mb-1">
              <strong>Teléfono:</strong> {data.phone || '-'}
            </p>
            <p className="mb-1">
              <strong>Género:</strong>{' '}
              {typeof data.gender === 'string'
                ? data.gender
                : data.gender?.description || '-'}
            </p>
            <p className="mb-1">
              <strong>Activo:</strong> {data.is_active ? 'Sí' : 'No'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
