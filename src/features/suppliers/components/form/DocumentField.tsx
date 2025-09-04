import React from "react";
import { DocumentFieldProps } from "./types";

export const DocumentField: React.FC<DocumentFieldProps> = ({ value, onChange, options }) => (
  <div className="col-md-3 pe-2">
    <label>Tipo de Documento</label>
    <select className="form-select" name="document_type" value={value} onChange={onChange}>
      <option value="">Seleccione</option>
      {options.map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
    </select>
  </div>
);