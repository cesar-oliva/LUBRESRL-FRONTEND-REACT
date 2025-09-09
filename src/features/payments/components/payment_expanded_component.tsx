import { PaymentType } from 'types/payment_type';

interface ExpandedComponentProps {
  data: PaymentType;
}

export default function ExpandedComponent({ data }: ExpandedComponentProps) {
  return (
    <div className="p-3 border bg-light">
      <h6>Detalles de Pagos</h6>
      <div className="row">
        <div className="col-md-6">
          <strong>Número de documento:</strong> {data.supplier.document_number}{' '}
          <br />
          <strong>Razón Social:</strong> {data.supplier.name} <br />
          <strong>Monto:</strong> {data.net_amount} <br />
          <strong>Metodo de pago:</strong> {data.payment_method} <br />
          <strong>base imponible:</strong> {data.taxable_base} <br />
          <strong>Procesado:</strong>{' '}
          {data.is_processed ? 'Activo' : 'Inactivo'} <br />
        </div>
      </div>
    </div>
  );
}
