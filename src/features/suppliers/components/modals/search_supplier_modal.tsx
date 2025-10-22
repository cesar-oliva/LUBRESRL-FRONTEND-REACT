import React, { useState } from 'react';
import { getSupplierJsonByCuit } from '@features/suppliers/apis/supplier_api';
import BaseModal from '@components/modals/base_modal'; // Asegurate del path correcto

interface Props {
  onCancel: () => void;
  onSearch: (
    document_number: string
  ) => Promise<{ status: string; message: string }>;
}

interface SupplierRecord {
  CUIT: string;
  COND: string;
  CONV: string;
  DESDE: string;
  HASTA: string;
  DENOMINACION: string;
  PORCENTAJE: string;
}

export default function SearchSupplierModal({ onCancel }: Props) {
  const [cuit, setCuit] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const formatDate = (str: string) => {
    if (!str || str.length !== 8) return str;
    const year = str.slice(0, 4);
    const month = str.slice(4, 6);
    const day = str.slice(6, 8);
    return `${day}/${month}/${year}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const data = await getSupplierJsonByCuit(cuit);

      if (!data || data.length === 0) {
        setMessage('No se encontró el supplier');
      } else {
        const supplier: SupplierRecord = data[0];
        setMessage(
          `Denominación: ${supplier.DENOMINACION}\n` +
            `Condición: ${supplier.COND}\n` +
            `Convenio: ${supplier.CONV}\n` +
            `Desde: ${formatDate(supplier.DESDE)}\n` +
            `Hasta: ${formatDate(supplier.HASTA)}\n` +
            `Porcentaje: ${supplier.PORCENTAJE || 'N/A'}`
        );
      }
    } catch (err) {
      setMessage('Ocurrió un error en la búsqueda');
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseModal title="Búsqueda de supplier" onCancel={onCancel} width="sm">
      <form onSubmit={handleSubmit}>
        <label>Ingrese el CUIT del Proveedor:</label>
        <input
          type="text"
          className="form-control mb-3"
          value={cuit}
          onChange={(e) => setCuit(e.target.value)}
          minLength={11}
          maxLength={11}
          required
        />
        <button
          type="submit"
          className="btn btn-outline-secondary w-100"
          disabled={loading}
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {message && (
        <div className="alert alert-info mt-3" role="alert">
          {message.split('\n').map((line, idx) => (
            <div key={idx}>{line}</div>
          ))}
        </div>
      )}
    </BaseModal>
  );
}
