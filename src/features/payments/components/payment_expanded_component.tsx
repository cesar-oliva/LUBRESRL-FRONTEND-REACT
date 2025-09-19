import { PaymentType } from '@features/payments/types';

interface ExpandedComponentProps {
  data: PaymentType;
}
import '@styles/expanded_style.css';

export default function PaymentsExpandedComponent({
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

                    </h5>
                    <p className="mb-2">
                      <i className="bi bi-telephone-fill me-2 text-success"></i>
                      <strong>Condición:</strong> {data.tax_condition}
                    </p>
                    <p className="mb-2">
                      <i className="bi bi-telephone-fill me-2 text-success"></i>
                      <strong>Convenio:</strong> {data.tax_payer}
                    </p>
                    <p className="mb-2">
                      <i className="bi bi-globe me-2 text-info"></i>
                      <strong>Retenciones:</strong> $ {data.taxable_base}
                    </p>
                    <p className="mb-2">
                      <i className="bi bi-envelope-fill me-2 text-danger"></i>
                      <strong>Método de pago:</strong> {data.payment_method}
                    </p>
                    <p className="mb-2">
                      <i className="bi bi-gear-fill me-2 text-dark"></i>
                      <strong>Procesado:</strong>{' '}
                        <span
                          className={`badge rounded-pill px-3 py-1 fs-6 ${
                            data.is_active === false
                              ? 'bg-secondary' // gris para pago anulado
                              : data.is_processed
                              ? 'bg-success'
                              : 'bg-danger'
                          }`}
                        >
                          {data.is_active === false
                            ? 'Pago Anulado'
                            : data.is_processed
                            ? 'Satisfactorio'
                            : 'Erroneo'}
                        </span>
                                            </p>
                  </div>
                </div>
              </div>

              {/* Columna derecha
              <div className="col-md-7 mb-3">
                {data.withholdings && data.withholdings.length > 0 ? (
                  <div className="row g-3">
                    {data.withholdings.map((item) => (
                      <div key={item.id} className="col-md-6">
                        <div className="card h-100">
                          <h5 className="card-header">
                            {item.withholding.name}
                          </h5>
                          <div className="card-body">
                            <h5 className="card-title">
                              <strong>Codigo:</strong> {item.withholding.tax_code}{' '}
                            </h5>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>Régimen:</strong> {item.tax_detail.code_regimen}
                            </p>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>Exclusión:</strong> ${' '}
                              {item.tax_detail.amount_not_subject}
                            </p>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>
                                {item.withholding.name.charAt(0).toUpperCase() +
                                  item.withholding.name.slice(1)}
                                :
                              </strong>{' '}
                              <span
                                className={
                                  parseFloat(item.withholding.default_tax_rate) > 10
                                    ? 'text-danger fw-bold'
                                    : 'text-success fw-bold'
                                }
                              >
                                {parseFloat(item.withholding.default_tax_rate).toFixed(3)}%
                              </span>
                            </p>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>Válido desde: </strong>
                              {item.withholding.start_date
                                ? new Date(item.withholding.start_date).toLocaleDateString(
                                    'es-AR',
                                    {
                                      day: '2-digit',
                                      month: '2-digit',
                                      year: 'numeric',
                                    }
                                  )
                                : '-'}
                            </p>
                            <p className="mb-2">
                              <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                              <strong>Válido hasta: </strong>
                              {item.withholding.valid_until
                                ? new Date(item.withholding.valid_until).toLocaleDateString(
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
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
