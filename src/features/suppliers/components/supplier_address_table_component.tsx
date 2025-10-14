import { SupplierAddressType } from '@features/suppliers/types/supplier_address_type';

type AddressTableProps = {
  addresses: SupplierAddressType[];
  handleDeleteAddress: (key: string | number) => void;
};

export default function SupplierAddressTable({
  addresses,
  handleDeleteAddress,
}: AddressTableProps) {
  if (!addresses || addresses.length === 0) return null;

  return (
    <table className="table mt-3">
      <thead>
        <tr>
          <th>Dirección completa</th>
          <th>Tipo</th>
          <th>Principal</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {addresses.map((addr, idx) => (
          <tr key={addr.id ?? idx}>
            <td>{addr.address.raw_address}</td>
            <td>{addr.address_type?.name ?? '-'}</td>
            <td>{addr.is_primary ? 'Sí' : 'No'}</td>
            <td>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger btn-icon"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteAddress(addr.id ?? idx); // Se usa _uid para la eliminación
                }}
              >
                <i className="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
