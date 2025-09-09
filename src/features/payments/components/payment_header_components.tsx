import '@styles/header_style.css';

interface Props {
  onAdd: () => void;
  onUpload: () => void;
  onSearch: () => void;
}

export default function PaymentsHeader({ onAdd, onUpload, onSearch }: Props) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center mb-3 w-100 gap-2">
      {/* Título */}
      <h1 className="title m-0">Pagos</h1>

      {/* Botones */}
      <div className="d-flex flex-row flex-wrap gap-2 mt-2 mt-md-0 ms-md-auto">
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={onSearch}
          // aquí podrías agregar un onClick si querés controlar desde React
        >
          <i className="fa-solid fa-search"></i> Consultar Pagos
        </button>
        <button
          type="button"
          className="btn btn-outline-success"
          onClick={onAdd}
        >
          <i className="fa-solid fa-add"></i> Agregar Pagos
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={onUpload}
        >
          <i className="fa-solid fa-cloud-arrow-up"></i> Actualizar Alicuota
        </button>
      </div>
    </div>
  );
}
