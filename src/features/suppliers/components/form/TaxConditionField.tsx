import React from "react";
import { TaxConditionFieldProps } from "./types";

export const TaxConditionField: React.FC<TaxConditionFieldProps> = ({ value, onChange, options }) => (
  <div className="col-md-4 pe-2">
    <label>Condición Tributaria</label>
    <select className="form-select" name="tax_condition" value={value} onChange={onChange} required>
      <option value="">Seleccione</option>
      {options.map(tc => (
        <option key={tc.id} value={tc.id}>{tc.name}</option>
      ))}
    </select>
  </div>
);
