import { SupplierType } from 'types/supplier_type';

interface ExpandedComponentProps {
  data: SupplierType;
}

export default function SuppliersExpandedComponent({
  data,
}: ExpandedComponentProps) {
  return (
    <div className="p-3 border bg-light">
      <h6>Detalles del proveedor</h6>
      <div className="row">
        <div className="col-md-6">
          {/* <strong>Código Postal:</strong> {data.town.code} <br />
          <strong>Provincia:</strong> {data.town.city.state.name} <br />
          <strong>Localidad:</strong> {data.town.city.name} <br /> */}
          <strong>Contacto:</strong> {data.contact_person} <br />
          <strong>Teléfono:</strong> {data.phone} <br />
          <strong>Email:</strong> {data.email} <br />
          <strong>Website:</strong> {data.website} <br />
          <strong>Fecha actualización:</strong> {data.date_updated} <br />
          <strong>Estado:</strong> {data.is_active ? 'Activo' : 'Inactivo'}{' '}
          <br />
        </div>
      </div>
    </div>
  );
}
