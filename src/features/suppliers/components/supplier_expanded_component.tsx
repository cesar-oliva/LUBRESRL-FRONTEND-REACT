import { SupplierType } from '@features/suppliers/types';

interface ExpandedComponentProps {
  data: SupplierType;
}

export default function SuppliersExpandedComponent({
  data,
}: ExpandedComponentProps) {
  return (
    <div className="card shadow-lg border-0 mb-4">
      <div className="card-body">
        <div className="d-flex align-items-start">
          {/* Contenido principal */}
          <div className="flex-grow-1">
            <div className="row">
              <div className="col-md-5 mb-3">
                {/* Columna izquierda */}
                <div className="card h-100">
                  <h5 className="card-header">Detalle</h5>
                  <div className="card-body">
                    <h5 className="card-title">
                      Contacto: <strong>{data.contact_person}</strong>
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
                      <strong>Fecha actualización:</strong> {data.updated_date}
                    </p>
                    <p className="mb-2">
                      <i className="bi bi-gear-fill me-2 text-dark"></i>
                      <strong>Estado:</strong>{' '}
                      <span
                        className={`badge rounded-pill px-3 py-1 fs-6 ${data.is_active ? 'bg-success' : 'bg-danger'}`}
                      >
                        {data.is_active ? 'Activo' : 'Inactivo'}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Columna derecha */}
              <div className="col-md-7 mb-3">
                {data.withholdings && data.withholdings.length > 0 ? (
                  <div className="row g-3">
                    {data.withholdings.map((item) => (
                      <div key={item.withholding} className="col-md-6">
                        <div className="card h-100">
                          <h5 className="card-header">
                            {item.withholding_name}-({item.withholding_tax_code}
                            )
                          </h5>
                          <div className="card-body">
                            <h5 className="card-title">
                              <strong>Codigo:</strong> {item.code_regimen}{' '}
                            </h5>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>Régimen:</strong> {item.description}
                            </p>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>Exclusión:</strong> ${' '}
                              {item.exclusion_value}
                            </p>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>
                                {item.withholding_name.charAt(0).toUpperCase() +
                                  item.withholding_name.slice(1)}
                                :
                              </strong>{' '}
                              <span
                                className={
                                  parseFloat(item.applied_tax_rate) > 10
                                    ? 'text-danger fw-bold'
                                    : 'text-success fw-bold'
                                }
                              >
                                {parseFloat(item.applied_tax_rate).toFixed(3)}%
                              </span>
                            </p>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>Vigencia: </strong>
                              {item.valid_until
                                ? new Date(item.valid_until).toLocaleDateString(
                                    'es-AR',
                                    {
                                      day: '2-digit',
                                      month: '2-digit',
                                      year: 'numeric',
                                    }
                                  )
                                : '-'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mb-2 text-muted">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    No se encontraron retenciones.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
