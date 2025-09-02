
interface TableSearchProps {
  filterText: string;
  onFilter: (text: string) => void;
}

export default function TableSearch({ filterText, onFilter }: TableSearchProps) {
  return (
    <div className="mb-3 row">
      <div className="col-md-6">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar..."
          value={filterText}
          onChange={(e) => onFilter(e.target.value)}
        />
      </div>
    </div>
  );
};