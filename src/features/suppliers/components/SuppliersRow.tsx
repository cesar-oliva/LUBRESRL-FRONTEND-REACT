import SupplierTypes from "../types/supplier";

interface Props {
  item: SupplierTypes;
  onDelete: (cuit: string) => void;
}

export default function SupplierRow({ item, onDelete }: Props) {
  return (
    <tr>
      <td>{item.cuit}</td>
      <td>{item.name}</td>
      <td>{item.street}</td>
      <td>{item.number}</td>
      <td>{item.phone}</td>
      <td>{item.email}</td>
      <td>{item.website}</td>
      <td>{item.contact_person}</td>
      <td>{item.condition}</td>
      <td>{item.date_updated}</td>
      <td>
        <button
          type="button"
          className="btn btn-sm btn-outline-info"
          data-bs-toggle="modal"
          data-bs-target="#createRetention"
        >
          <i className="fa-solid fa-file-invoice-dollar"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-warning"
          data-bs-toggle="modal"
          data-bs-target="#updateSupplier"
        >
          <i className="fa-solid fa-pencil"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          data-bs-toggle="modal"
          data-bs-target="#deleteSupplier"
          onClick={() => onDelete(item.cuit)}
        >
          <i className="fa-solid fa-trash"></i>
        </button>
      </td>
    </tr>
  );
}