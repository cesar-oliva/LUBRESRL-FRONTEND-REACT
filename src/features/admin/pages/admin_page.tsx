import { Link } from 'react-router-dom';
import { resourceCatalog } from '../config/resource_catalog';

export default function AdminPage() {
  return (
    <div className="container-fluid mt-4">
      <h1>Administración</h1>
      <p className="text-muted">Gestioná los recursos disponibles en el tenant actual.</p>
      <div className="row g-3">
        {resourceCatalog.map((resource) => (
          <div className="col-12 col-md-6 col-xl-4" key={resource.key}>
            <Link className="card h-100 text-decoration-none" to={`/admin/${resource.key}`}>
              <div className="card-body">
                <h2 className="h5 text-dark">{resource.label}</h2>
                <small className="text-muted">{resource.namespace}/{resource.endpoint}</small>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
