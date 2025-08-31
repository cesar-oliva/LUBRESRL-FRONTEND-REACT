import { WithholdingTypes } from "types/withholding_type";

interface Props {
  item: WithholdingTypes;
  onDelete: (number: string) => void;
}

export default function WithholdingRow({ item, onDelete }: Props) {
  return (
    <tr className={item.status ? "" : "retention-disabled"}>
      <td className="td-item">{item.number}</td>
      <td className="td-item">{item.date}</td>
      <td className="td-item">{item.cuit}</td>
      <td className="td-item">{item.company}</td>
      <td className="td-item">{item.tax}</td>
      <td className="td-item">{item.number_receipt}</td>
      <td className="td-item">{item.amount}</td>
      <td className="td-item">{item.base_calculation}</td>
      <td className="td-item">{item.total_tax}</td>
      <td className="td-item">{item.type}</td>
      <td className="td-item">
        <button
          type="button"
          className="btn btn-sm btn-outline-info me-1"
          data-bs-toggle="modal"
          data-bs-target="#createRetention"
          disabled={!item.status}
        >
          <i className="fa-solid fa-file-pdf"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-warning me-1"
          data-bs-toggle="modal"
          data-bs-target="#updateRetention"
          disabled={!item.status}
        >
          <i className="fa-solid fa-pencil"></i>
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onDelete(item.number)}
          disabled={!item.status}
        >
          <i className="fa-solid fa-trash"></i>
        </button>
      </td>
    </tr>
  );
}