import { SupplierTypes } from 'types/supplier_type';

interface Props {
  item: SupplierTypes;
  onDelete: (cuit: string) => void;
}

export default function SupplierRow({ item, onDelete }: Props) {
  return (
    <tr>
      <td className="td-item">{item.cuit}</td>
      <td className="td-item">{item.tax_condition?.name ?? "-"}</td>
      <td className="td-item">{item.name}</td>
      <td className="td-item">{item.street}</td>
      <td className="td-item">{item.number}</td>
      <td className="td-item">{item.town?.code ?? "-"}</td>
      <td className="td-item">{item.town?.city?.name ?? "-"}</td>
      <td className="td-item">{item.town?.name ?? "-"}</td>
      <td className="td-item">{item.contact_person}</td>
      <td className="td-item">{item.phone}</td>
      <td className="td-item">{item.email}</td>
      <td className="td-item">{item.website}</td>
      <td className="td-item">{item.date_updated}</td>
      <td className="td-item">{item.is_active}</td>
      <td className="td-item">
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