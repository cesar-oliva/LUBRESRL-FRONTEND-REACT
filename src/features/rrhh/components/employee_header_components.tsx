import '@styles/header_style.css';

interface Props {
  onAdd?: () => void;
  onUpload?: () => void;
  onSearch?: () => void;
}

export default function EmployeeHeader({
  onAdd,
  onUpload,
  onSearch,
}: Props) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center mb-3 w-100 gap-2">
      <h1 className="title m-0">Empleados</h1>

      <div className="d-flex flex-row flex-wrap gap-2 mt-2 mt-md-0 ms-md-auto">
        {onSearch && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onSearch}
          >
            <i className="fa-solid fa-search"></i> Buscar
          </button>
        )}
        {onAdd && (
          <button
            type="button"
            className="btn btn-outline-success"
            onClick={onAdd}
          >
            <i className="fa-solid fa-add"></i> Nuevo
          </button>
        )}
        {onUpload && (
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={onUpload}
          >
            <i className="fa-solid fa-cloud-arrow-up"></i> Subir
          </button>
        )}
      </div>
    </div>
  );
}
