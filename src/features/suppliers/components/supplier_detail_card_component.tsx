// components/SupplierDetailCard.tsx
import { SupplierType } from '@features/suppliers/types';

interface Props {
  data: SupplierType;
}

export default function SupplierDetailCard({ data }: Props) {
  return (
    <div className="card expanded-card shadow-lg border-0 mb-4 pb-4">
      <h5 className="card-header">Contacto: {data.contact_person}</h5>
      <div className="card-body">
        <h5 className="card-title fs-6">
         
        </h5>
        <p className="mb-2">
          <i className="bi bi-telephone-fill me-2 text-success"></i>
          <strong>Teléfono:</strong> {data.phone}
        </p>
        <p className="mb-2">
          <i className="bi bi-envelope-fill me-2 text-danger"></i>
          <strong>Email:</strong> {data.email}
        </p>
        <p className="mb-2">
          <i className="bi bi-globe me-2 text-info"></i>
          <strong>Website:</strong> {data.website}
        </p>
        <p className="mb-2">
          <i className="bi bi-calendar-event-fill me-2 text-warning"></i>
          <strong>Fecha actualización: </strong> 
          {data.updated_date
                  ? new Date(data.updated_date).toLocaleDateString('es-AR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })
                  : '-'}
        </p>
        <p className="mb-2">
          <i className="bi bi-gear-fill me-2 text-dark"></i>
          <strong>Estado:</strong>{' '}
          <span
            className={`badge rounded-pill px-3 py-1 fs-6 ${
              data.is_active ? 'bg-success' : 'bg-danger'
            }`}
          >
            {data.is_active ? 'Activo' : 'Inactivo'}
          </span>
        </p>
      </div>
    </div>
  );
}
