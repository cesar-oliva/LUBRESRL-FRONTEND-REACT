import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  createResource,
  deleteResource,
  getResourceOptions,
  listResources,
  updateResource,
} from '../apis/resource_api';
import { resourceCatalog } from '../config/resource_catalog';
import type {
  ResourceField,
  ResourceRecord,
} from '../types/resource_types';

const fieldValue = (value: unknown) =>
  value === null || value === undefined
    ? ''
    : typeof value === 'object'
      ? JSON.stringify(value, null, 2)
      : String(value);

const parseValue = (value: string, field: ResourceField): unknown => {
  if (field.type === 'boolean') return value === 'true';
  if (field.type === 'integer' || field.type === 'number') {
    return value === '' ? null : Number(value);
  }
  if (field.type === 'json' || field.type === 'list') {
    return value === '' ? null : JSON.parse(value);
  }
  return value;
};

export default function ResourcePage() {
  const { resourceKey } = useParams();
  const config = resourceCatalog.find((item) => item.key === resourceKey);
  const [records, setRecords] = useState<ResourceRecord[]>([]);
  const [fields, setFields] = useState<ResourceField[]>([]);
  const [selected, setSelected] = useState<ResourceRecord | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!config) return;
    setLoading(true);
    try {
      const [page, metadata] = await Promise.all([
        listResources(config, { limit: 100, offset: 0, search }),
        getResourceOptions(config).catch(() => []),
      ]);
      setRecords(page.records);
      setFields(metadata);
      setError(null);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo cargar el recurso.');
    } finally {
      setLoading(false);
    }
  }, [config, search]);

  useEffect(() => {
    void load();
  }, [load]);

  const visibleFields = useMemo(() => {
    if (fields.length) return fields.filter((field) => !field.readOnly);
    const first = records[0];
    return first
      ? Object.keys(first)
          .filter((key) => !['id', 'pk', 'uuid'].includes(key))
          .map((key) => ({ key, label: key, type: 'string' }))
      : [];
  }, [fields, records]);

  if (!config) {
    return <div className="container-fluid mt-4"><div className="alert alert-warning">Recurso no encontrado.</div></div>;
  }

  const openForm = (record?: ResourceRecord) => {
    setSelected(record ?? null);
    setFormOpen(true);
    setForm(
      Object.fromEntries(visibleFields.map((field) => [field.key, fieldValue(record?.[field.key])])),
    );
    setError(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = Object.fromEntries(
        visibleFields
          .filter((field) => form[field.key] !== '' || field.required)
          .map((field) => [field.key, parseValue(form[field.key] ?? '', field)]),
      );
      if (selected) await updateResource(config, selected, payload);
      else await createResource(config, payload);
      setNotice(selected ? 'Registro actualizado correctamente.' : 'Registro creado correctamente.');
      setSelected(null);
      setFormOpen(false);
      await load();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo guardar el registro.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (record: ResourceRecord) => {
    if (!window.confirm('¿Confirmás eliminar este registro?')) return;
    try {
      await deleteResource(config, record);
      setNotice('Registro eliminado correctamente.');
      await load();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'No se pudo eliminar el registro.');
    }
  };

  const columns = records.length ? Object.keys(records[0]).slice(0, 6) : [];

  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>{config.label}</h1>
        <button className="btn btn-primary" onClick={() => openForm()}>Nuevo</button>
      </div>
      {notice && <div className="alert alert-success">{notice}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="card">
        <div className="card-body">
          <input
            className="form-control mb-3"
            placeholder="Buscar..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {loading ? <p>Cargando...</p> : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}<th>Acciones</th></tr></thead>
                <tbody>
                  {records.map((record, index) => (
                    <tr key={String(record.id ?? record.pk ?? record.uuid ?? index)}>
                      {columns.map((column) => <td key={column}>{fieldValue(record[column])}</td>)}
                      <td className="text-nowrap">
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openForm(record)}>Editar</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => void remove(record)}>Eliminar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!records.length && <p className="text-muted mb-0">No hay registros.</p>}
            </div>
          )}
        </div>
      </div>
      {formOpen && (
        <div className="modal d-block" tabIndex={-1} role="dialog">
          <div className="modal-dialog modal-lg" role="document">
            <div className="modal-content">
              <form onSubmit={submit}>
                <div className="modal-header"><h2 className="modal-title">{selected ? 'Editar' : 'Nuevo'} {config.label}</h2><button type="button" className="btn-close" onClick={() => { setSelected(null); setFormOpen(false); }} /></div>
                <div className="modal-body">
                  {visibleFields.map((field) => (
                    <div className="mb-3" key={field.key}>
                      <label className="form-label" htmlFor={`field-${field.key}`}>{field.label}{field.required && ' *'}</label>
                      {field.choices ? (
                        <select id={`field-${field.key}`} className="form-select" value={form[field.key] ?? ''} required={field.required} onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}>
                          <option value="">Seleccionar...</option>
                          {field.choices.map((choice) => <option key={String(choice.value)} value={String(choice.value)}>{choice.display_name}</option>)}
                        </select>
                      ) : field.type === 'boolean' ? (
                        <select id={`field-${field.key}`} className="form-select" value={form[field.key] ?? ''} onChange={(event) => setForm({ ...form, [field.key]: event.target.value })}>
                          <option value="">Seleccionar...</option><option value="true">Sí</option><option value="false">No</option>
                        </select>
                      ) : field.type === 'json' || field.type === 'list' || (form[field.key]?.length ?? 0) > 120 ? (
                        <textarea id={`field-${field.key}`} className="form-control" rows={4} value={form[field.key] ?? ''} required={field.required} onChange={(event) => setForm({ ...form, [field.key]: event.target.value })} />
                      ) : (
                        <input id={`field-${field.key}`} className="form-control" type={field.type === 'integer' || field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'} value={form[field.key] ?? ''} required={field.required} maxLength={field.maxLength} onChange={(event) => setForm({ ...form, [field.key]: event.target.value })} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => { setSelected(null); setFormOpen(false); }}>Cancelar</button><button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Guardando...' : 'Guardar'}</button></div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
