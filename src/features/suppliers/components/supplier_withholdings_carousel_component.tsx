// SupplierWithholdingsCarousel.tsx
import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

// Define un tipo mínimo para simular SupplierType['withholdings']
interface Withholding {
  id: string;
  withholding: {
    tax_code: string;
    name: string;
    default_tax_rate: string;
  };
  income_tax_regimen?: {
    code_regimen?: string;
  };
  amount_not_subject: number;
  start_date?: string;   // ISO date string "YYYY-MM-DD"
  valid_until?: string;  // ISO date string "YYYY-MM-DD"
}

interface Props {
  withholdings: Withholding[];
}

export default function SupplierWithholdingsCarousel({ withholdings }: Props) {
  if (!withholdings || withholdings.length === 0) {
    return (
      <p className="mb-2 text-muted">
        <i className="bi bi-exclamation-circle me-2"></i>
        No se encontraron retenciones.
      </p>
    );
  }

  return (
    <Carousel
    variant="dark"
    interval={null}
    touch
    keyboard
    style={{ maxWidth: '600px', minHeight: '50px', margin: 'auto' }}
  >
    {withholdings.map((item) => (
    <Carousel.Item key={item.id} style={{ minHeight: '280px' }}>
      <div className="d-flex justify-content-center align-items-center">
        {item.withholding.tax_code === 924 ? (
          // 👉 Card personalizado para tax_code 924
          <div className="card expanded-card shadow-lg border-0 pb-4">
            <h5 className="card-header">{item.withholding.tax_code}-{item.withholding.name}</h5>
            <div className="card-body">
              <p className="mb-2">
                <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                <strong>Convenio:</strong> {item.income_tax_regimen?.code_regimen || ''}
              </p>
              <p className="mb-2">
                <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                <strong>Monto no sujeto:</strong> ${item.amount_not_subject}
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
                {item.start_date
                  ? new Date(item.start_date + 'T00:00:00').toLocaleDateString('es-AR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })
                  : '-'}
              </p>
              <p className="mb-2">
                <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                <strong>Válido hasta: </strong>
                {item.valid_until
                  ? new Date(item.valid_until + 'T00:00:00').toLocaleDateString('es-AR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })
                  : '-'}
              </p>
            </div>
          </div>
        ) : (
          // 👉 Card por defecto
          <div className="card expanded-card shadow-lg border-0 pb-4">
            <h5 className="card-header">
              {item.withholding.tax_code}-{item.withholding.name}
            </h5>
            <div className="card-body">
              <p className="mb-2">
                <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                <strong>Régimen:</strong> {item.income_tax_regimen?.code_regimen || ''}
              </p>
              <p className="mb-2">
                <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                <strong>Monto no sujeto:</strong> ${item.amount_not_subject}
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
                {item.start_date
                  ? new Date(item.start_date + 'T00:00:00').toLocaleDateString('es-AR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })
                  : '-'}
              </p>
              <p className="mb-2">
                <i className="bi bi-file-earmark-text-fill me-2 text-secondary"></i>
                <strong>Válido hasta: </strong>
                {item.valid_until
                  ? new Date(item.valid_until + 'T00:00:00').toLocaleDateString('es-AR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    })
                  : '-'}
              </p>
            </div>
          </div>
        )}
      </div>
    </Carousel.Item>
  ))}
  </Carousel>
    );
  }
                