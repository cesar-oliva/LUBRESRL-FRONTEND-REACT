import React, { useMemo } from "react";
import { AddressFieldsProps } from "./types";

export const AddressFields: React.FC<AddressFieldsProps> = ({ towns, formData, setFormData }) => {
  // Provincias únicas (state) a partir de towns
  const states = useMemo(
    () => [...new Map(towns.map(t => [t.city.state.id, t.city.state])).values()],
    [towns]
  );

  // Filtrar códigos postales según la provincia seleccionada
  const filteredCodes = useMemo(
    () => [
      ...new Set(
        towns
          .filter(t => t.city.state.id === parseInt(formData.state_id))
          .map(t => t.code)
      )
    ],
    [towns, formData.state_id]
  );

  // Filtrar localidades según código postal seleccionado
  const filteredTowns = useMemo(
    () => towns.filter(t => t.code === formData.code),
    [towns, formData.code]
  );

  return (
    <>
      <div className="col-md-3">
        <label>Provincia</label>
        <select
          className="form-select"
          value={formData.state_id}
          onChange={(e) =>
            setFormData({ ...formData, state_id: e.target.value, code: "", town: { id: 0 } })
          }
        >
          <option value="">Seleccione</option>
          {states.map(state => (
            <option key={state.id} value={state.id}>{state.name}</option>
          ))}
        </select>
      </div>

      <div className="col-md-3">
        <label>Código Postal</label>
        <select
          className="form-select"
          value={formData.code}
          onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          disabled={!formData.state_id}
        >
          <option value="">Seleccione</option>
          {filteredCodes.map(code => (
            <option key={code} value={code}>{code}</option>
          ))}
        </select>
      </div>

      <div className="col-md-6">
        <label>Localidad</label>
        <select
          className="form-select"
          value={formData.town.id}
          onChange={(e) => {
            const townId = parseInt(e.target.value);
            const town = filteredTowns.find(t => t.id === townId);
            setFormData(prev => ({ ...prev, town: town || { id: 0, code: "", name: "", city: { id: 0, name: "", full_name: "", category: "", centroid: { id: 0, latitude: "", longitude: "" }, state: { id: 0, name: "", full_name: "", iso_id: "", iso_name: "", country: { id: 0, name: "" } } } } }));
          }}
          disabled={!formData.code}
        >
          <option value="">Seleccione</option>
          {filteredTowns.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>
    </>
  );
};