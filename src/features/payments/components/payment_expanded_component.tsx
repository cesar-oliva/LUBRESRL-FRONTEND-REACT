import { PaymentType } from '@features/payments/types';
import '@styles/expanded_style.css';

interface ExpandedComponentProps {
  data: PaymentType;
}


export default function PaymentsExpandedComponent({
  data,
}: ExpandedComponentProps) {
  return (
    <div className="card shadow-lg border-0 mb-4">
      <div className="card-body">
        <div className="d-flex align-items-start">
          {/* Contenido principal */}
          <div className="grow">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
