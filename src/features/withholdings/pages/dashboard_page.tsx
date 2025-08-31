import React, { useState, useEffect } from "react";
import WithholdingDashboard from "@features/withholdings/components/withholding_dashboard_component";
import SupplierDashboard from "@features/suppliers/components/supplier_dashboard_component";
import { useWithholdingApi } from "@apis/withholding_api";
import { WithholdingType } from "types/withholding_type";
import useTenant from "@hooks/use_tenant_hook";

export default function DashboardPage() {
  const tenant = useTenant();
  const { fetchWithholdings } = useWithholdingApi();

  const [withholdings, setWithholdings] = useState<WithholdingType[]>([]);
  const [filteredWithholdings, setFilteredWithholdings] = useState<WithholdingType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [month, setMonth] = useState<number | "">("");
  const [year, setYear] = useState<number | "">("");
  const [type, setType] = useState<"IIBB" | "Ganancias" | "">("");

  useEffect(() => {
    const loadData = async () => {
      if (!tenant) {
        setError("No se detectó el tenant.");
        setLoading(false);
        return;
      }
      try {
        const data = await fetchWithholdings();
        setWithholdings(data);
        setFilteredWithholdings(data);
      } catch (err) {
        console.error(err);
        setError("Error al cargar retenciones");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [tenant]);

  useEffect(() => {
    // Filtrado dinámico
    let filtered = [...withholdings];
    if (month) filtered = filtered.filter(w => new Date(w.date).getMonth() + 1 === month);
    if (year) filtered = filtered.filter(w => new Date(w.date).getFullYear() === year);
    if (type) filtered = filtered.filter(w => w.type === type);
    setFilteredWithholdings(filtered);
  }, [month, year, type, withholdings]);

  if (loading) return <p>Cargando dashboard...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container mt-4">
      <h2>Dashboard de Retenciones</h2>

      {/* Filtros */}
      <div className="row mb-4">
        <div className="col-md-3">
          <label>Mes</label>
          <select className="form-select" value={month} onChange={e => setMonth(Number(e.target.value) || "")}>
            <option value="">Todos</option>
            {[...Array(12)].map((_, i) => (
              <option key={i+1} value={i+1}>{new Date(0, i).toLocaleString("es-AR", { month: "long" })}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <label>Año</label>
          <select className="form-select" value={year} onChange={e => setYear(Number(e.target.value) || "")}>
            <option value="">Todos</option>
            {[2023,2024,2025,2026,2027,2028].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label>Tipo de Retención</label>
          <select className="form-select" value={type} onChange={e => setType(e.target.value as any)}>
            <option value="">Todos</option>
            <option value="IIBB">IIBB</option>
            <option value="Ganancias">Ganancias</option>
          </select>
        </div>
      </div>

      {/* Dashboards */}
      <h4>Resumen de Retenciones</h4>
      <WithholdingDashboard withholdings={filteredWithholdings} />

      <h4 className="mt-4">Resumen por Proveedor</h4>
      <SupplierDashboard withholdings={filteredWithholdings} />
    </div>
  );
}