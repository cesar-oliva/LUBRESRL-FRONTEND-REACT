interface Props {
  onAdd: () => void;
  onDownload: () => void;
  onSearch: () => void;
}

export default function WithholdingHeader({ onAdd, onDownload, onSearch }: Props) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center mb-3 w-100 gap-2">
      <h1 className="title m-0">Retenciones</h1>

      <div className="d-flex flex-row flex-wrap gap-2 mt-2 mt-md-0 ms-md-auto">
        <button type="button" className="btn btn-outline-success" onClick={onAdd}>
          <i className="fa-solid fa-add"></i> Agregar Retención
        </button>
        <button type="button" className="btn btn-outline-primary" onClick={onDownload}>
          <i className="fa-solid fa-download"></i> Descargar Retenciones
        </button>
      </div>
    </div>
  );
}