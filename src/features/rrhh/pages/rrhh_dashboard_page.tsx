import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchContractMetrics, fetchEmployeeMetrics } from '../apis/rrhh_api';

type Metrics = {
  employees: number;
  activeContracts: number;
  expiredContracts: number;
};

export default function RrhhDashboardPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchEmployeeMetrics(), fetchContractMetrics()])
      .then(([employees, contracts]) => setMetrics({
        employees: employees.active,
        activeContracts: contracts.active,
        expiredContracts: contracts.expired,
      }))
      .catch((requestError: unknown) => setError(
        requestError instanceof Error ? requestError.message : 'No se pudieron cargar las métricas.',
      ));
  }, []);

  return (
    <div className="container-fluid mt-4">
      <h1>Recursos Humanos</h1>
      <p className="text-muted">Gestión de empleados, contratos y vacaciones del tenant actual.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-3 mb-4">
        {[
          ['Empleados activos', metrics?.employees ?? '—', 'primary'],
          ['Contratos activos', metrics?.activeContracts ?? '—', 'success'],
          ['Contratos vencidos', metrics?.expiredContracts ?? '—', 'warning'],
        ].map(([label, value, color]) => (
          <div className="col-12 col-md-4" key={label}>
            <div className={`card border-${color}`}><div className="card-body">
              <div className="text-muted">{label}</div><div className="display-6">{value}</div>
            </div></div>
          </div>
        ))}
      </div>
      <div className="row g-3">
        {[
          ['Empleados', '/admin/employees', 'ABM de legajos, datos personales y estado.'],
          ['Contratos', '/admin/contracts', 'Altas, bajas, vigencias y relaciones laborales.'],
          ['Vacaciones', '/rrhh/vacaciones', 'Resumen anual, solicitudes y timeline.'],
        ].map(([title, path, description]) => (
          <div className="col-12 col-md-4" key={path}>
            <Link to={path} className="card h-100 text-decoration-none">
              <div className="card-body"><h2 className="h5 text-dark">{title}</h2><p className="text-muted mb-0">{description}</p></div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
