import { AddressType } from 'types/common'; // ajustá según tu tipo

type AddressTableProps = {
  addresses: AddressType[];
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
          <tr key={addr._uid ?? idx}>
            <td>{addr.raw_address}</td>
            <td>{addr.address_type_detail?.name ?? '-'}</td>
            <td>{addr.is_primary ? 'Sí' : 'No'}</td>
            <td>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger btn-icon"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteAddress(addr._uid ?? idx);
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
