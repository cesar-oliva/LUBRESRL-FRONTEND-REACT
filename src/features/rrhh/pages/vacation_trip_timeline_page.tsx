import React, { useEffect, useMemo, useState } from 'react';
import { VacationTimeline } from '@features/rrhh/components';
import { fetchVacationSummaries } from '../apis/rrhh_api';
import type { VacationSummaryType, VacationTripType } from '@features/rrhh/types';
import { createVacationTrip, deleteVacationTrip, updateVacationTrip } from '../apis/rrhh_api';

export default function ShowVacationTripPageTimeline() {
  const [vacationSummaryData, setVacationSummaryData] = useState<
    VacationSummaryType[] | null
  >(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [period, setPeriod] = useState('');
  const [selectedTrip, setSelectedTrip] = useState<VacationTripType | null>(null);
  const [form, setForm] = useState({ vacation_summary: '', start_date: '', end_date: '', state: 'SO' });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchVacationSummaries();
        setVacationSummaryData(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'No se pudo cargar el resumen de vacaciones.');
      }
    }

    loadData();
  }, []);

  const filteredData = useMemo(
    () => vacationSummaryData?.filter((summary) => !period || summary.period === period) ?? [],
    [period, vacationSummaryData],
  );

  const submitTrip = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const payload = {
        vacation_summary: Number(form.vacation_summary),
        start_date: form.start_date,
        end_date: form.end_date,
        state: form.state,
      };
      if (selectedTrip?.id !== undefined) await updateVacationTrip(selectedTrip.id, payload);
      else await createVacationTrip(payload);
      setSelectedTrip(null);
      setShowAddModal(false);
      const data = await fetchVacationSummaries();
      setVacationSummaryData(data);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo guardar la solicitud.');
    }
  };

  const removeTrip = async (trip: VacationTripType) => {
    if (!window.confirm('¿Eliminar esta solicitud de vacaciones?')) return;
    try {
      await deleteVacationTrip(trip.id);
      setVacationSummaryData(await fetchVacationSummaries());
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo eliminar la solicitud.');
    }
  };

  if (!vacationSummaryData) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="d-flex gap-2 mb-3">
        <input className="form-control" style={{ maxWidth: 180 }} placeholder="Período (ej. 2026)" value={period} onChange={(event) => setPeriod(event.target.value)} />
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>Nueva solicitud</button>
      </div>
      <VacationTimeline data={filteredData} />
      <div className="card mt-4">
        <div className="card-body">
          <h2 className="h5">Solicitudes y períodos</h2>
          <div className="table-responsive">
            <table className="table table-sm align-middle">
              <thead><tr><th>Empleado</th><th>Período</th><th>Desde</th><th>Hasta</th><th>Días</th><th>Estado</th><th /></tr></thead>
              <tbody>
                {filteredData.flatMap((summary) => (summary.trips ?? []).map((trip) => (
                  <tr key={trip.id ?? `${trip.start_date}-${trip.end_date}`}>
                    <td>{summary.contract?.employee_name ?? 'Empleado'}</td>
                    <td>{summary.period}</td><td>{trip.start_date}</td><td>{trip.end_date}</td>
                    <td>{Math.max(1, Math.ceil((new Date(trip.end_date).getTime() - new Date(trip.start_date).getTime()) / 86400000) + 1)}</td>
                    <td>{trip.state}</td>
                    <td className="text-nowrap">
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => { setSelectedTrip(trip); setForm({ vacation_summary: String(summary.id ?? ''), start_date: trip.start_date, end_date: trip.end_date, state: trip.state }); setShowAddModal(true); }}>Editar</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => void removeTrip(trip)}>Eliminar</button>
                    </td>
                  </tr>
                )))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showAddModal && (
        <div className="modal d-block" tabIndex={-1}><div className="modal-dialog"><div className="modal-content">
          <form onSubmit={submitTrip}>
            <div className="modal-header"><h2 className="h5">Solicitud de vacaciones</h2><button type="button" className="btn-close" onClick={() => setShowAddModal(false)} /></div>
            <div className="modal-body">
              <label className="form-label">ID del resumen</label><input className="form-control mb-2" required value={form.vacation_summary} onChange={(event) => setForm({ ...form, vacation_summary: event.target.value })} />
              <label className="form-label">Inicio</label><input type="date" className="form-control mb-2" required value={form.start_date} onChange={(event) => setForm({ ...form, start_date: event.target.value })} />
              <label className="form-label">Fin</label><input type="date" className="form-control mb-2" required value={form.end_date} onChange={(event) => setForm({ ...form, end_date: event.target.value })} />
              <label className="form-label">Estado</label><input className="form-control" maxLength={2} value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })} />
            </div>
            <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancelar</button><button type="submit" className="btn btn-primary">Guardar</button></div>
          </form>
        </div></div></div>
      )}
    </div>
  );
}
