// components/SupplierWithholdings.tsx
import { SupplierType } from '@features/suppliers/types';

interface Props {
  withholdings: SupplierType['withholdings'];
}

export default function SupplierWithholdingsCard({ withholdings }: Props) {
  if (!withholdings || withholdings.length === 0) {
    return (
      <p className="mb-2 text-muted">
        <i className="bi bi-exclamation-circle me-2"></i>
        No se encontraron retenciones.
      </p>
    );
  }

  return (
    <div className="row g-3">
      {withholdings.map((item) => (
        <div key={item.id} className="col-md-4">
          <div className="card expanded-card shadow-lg border-0 mb-4 pb-8">
            <h5 className="card-header"> {item.withholding.tax_code}-{item.withholding.name}</h5>
            <div className="card-body">
              <h5 className="card-title fs-6">
                
              </h5>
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
        </div>
      ))}
    </div>
  );
}
