import { useState, useEffect } from 'react';
import { WithholdingType } from 'types/withholding_type';
import { useWithholdingApi } from '@features/suppliers/apis/withholding_api';

import { getTenantFromHost } from '@hooks/use_tenant_hook';


export default function WithholdingGrossPage() {
  const tenant = getTenantFromHost();

  const [withholdings, setWithholdings] = useState<WithholdingType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  const [selectedWithholding, setSelectedWithholding] =
    useState<WithholdingType | null>(null);

  const { fetchWithholdings, createWithholding } = useWithholdingApi();

  // Carga inicial de retenciones
  useEffect(() => {
    const loadWithholdings = async () => {
      if (!tenant) {
        setError('No se detectó el tenant.');
        setLoading(false);
        return;
      }
      try {
        const data = await fetchWithholdings();
        setWithholdings(data);
      } catch (err) {
        console.error(err);
        setError('No se pudieron cargar las retenciones.');
      } finally {
        setLoading(false);
      }
    };
    loadWithholdings();
  }, [tenant]);

  // Agregar retención
  const handleAddWithholding = async (newWithholding: WithholdingType) => {
    try {
      const created = await createWithholding(newWithholding);
      setWithholdings([...withholdings, created]);
      setShowAddModal(false);
      setStatusMessage('Retención agregada correctamente.');
      return undefined;
    } catch (err: any) {
      return err.message || 'Error al agregar retención';
    }
  };

  // Actualizar retención
  const handleUpdateWithholding = (updated: WithholdingType) => {
    setWithholdings(
      withholdings.map((w) => (w.id === updated.id ? updated : w))
    );
    setShowUpdateModal(false);
    setSelectedWithholding(null);
    setStatusMessage('Retención actualizada correctamente.');
  };

  // Eliminar retención
  const handleDeleteWithholding = (id: number) => {
    setWithholdings(withholdings.filter((w) => w.id !== id));
    setShowDeleteModal(false);
    setSelectedWithholding(null);
    setStatusMessage('Retención eliminada correctamente.');
  };

  // Abrir modales
  const openUpdateModal = (w: WithholdingType) => {
    setSelectedWithholding(w);
    setShowUpdateModal(true);
  };
  const openDeleteModal = (w: WithholdingType) => {
    setSelectedWithholding(w);
    setShowDeleteModal(true);
  };
  const openViewModal = (w: WithholdingType) => {
    setSelectedWithholding(w);
    setShowViewModal(true);
  };

  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => setStatusMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  return (
    <div className="container-fluid mt-4">
      <WithholdingsHeader
        onDownload={() => setShowDownloadModal(true)}
        title="Retenciones Ingresos Brutos"
      />

      {statusMessage && (
        <div className="alert alert-success">{statusMessage}</div>
      )}
      {loading && <p>Cargando retenciones...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="accordion" id="withholdingAccordion">
          {['Ingresos Brutos', 'Ganancias'].map((type) => {
            const filtered = withholdings.filter((w) => w.type === type);
            return (
              <div key={type} className="accordion-item">
                <h2 className="accordion-header" id={`heading${type}`}>
                  <button
                    className={`accordion-button ${type === 'Ganancias' ? 'collapsed' : ''}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse${type}`}
                    aria-expanded={type === 'IIBB'}
                    aria-controls={`collapse${type}`}
                  >
                    Retenciones {type} ({filtered.length})
                  </button>
                </h2>
                <div
                  id={`collapse${type}`}
                  className={`accordion-collapse collapse ${type === 'IIBB' ? 'show' : ''}`}
                  aria-labelledby={`heading${type}`}
                  data-bs-parent="#withholdingAccordion"
                >
                  <div className="accordion-body">
                    <WithholdingsTable
                      withholdings={filtered}
                      onUpdate={openUpdateModal}
                      onDelete={openDeleteModal}
                      onView={openViewModal} // visualización PDF
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modales */}
      {showAddModal && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ zIndex: 1040 }}
            onClick={() => setShowAddModal(false)}
          />
          <div
            className="modal fade show"
            style={{ display: 'block', zIndex: 1050 }}
          >
            <AddWithholdingModal
              onSubmit={handleAddWithholding}
              onCancel={() => setShowAddModal(false)}
              onSuccess={(msg) => setStatusMessage(msg)}
            />
          </div>
        </>
      )}

      {showUpdateModal && selectedWithholding && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ zIndex: 1040 }}
            onClick={() => setShowUpdateModal(false)}
          />
          <div
            className="modal fade show"
            style={{ display: 'block', zIndex: 1050 }}
          >
            <UpdateWithholdingModal
              withholding={selectedWithholding}
              onCancel={() => setShowUpdateModal(false)}
              onSubmit={handleUpdateWithholding}
            />
          </div>
        </>
      )}

      {showDeleteModal && selectedWithholding && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ zIndex: 1040 }}
            onClick={() => setShowDeleteModal(false)}
          />
          <div
            className="modal fade show"
            style={{ display: 'block', zIndex: 1050 }}
          >
            <DeleteWithholdingModal
              message={`¿Estás seguro que querés eliminar la retención de ${selectedWithholding.supplier}?`}
              onCancel={() => setShowDeleteModal(false)}
              onDelete={() => handleDeleteWithholding(selectedWithholding.id)}
            />
          </div>
        </>
      )}

      {showDownloadModal && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ zIndex: 1040 }}
            onClick={() => setShowDownloadModal(false)}
          />
          <div
            className="modal fade show"
            style={{ display: 'block', zIndex: 1050 }}
          >
            <DownloadWithholdingModal
              onCancel={() => setShowDownloadModal(false)}
            />
          </div>
        </>
      )}

      {showViewModal && selectedWithholding && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ zIndex: 1040 }}
            onClick={() => setShowViewModal(false)}
          />
          <div
            className="modal fade show"
            style={{ display: 'block', zIndex: 1050 }}
          >
            <ViewWithholdingModal
              url={selectedWithholding.pdf_url} // URL del backend
              onClose={() => setShowViewModal(false)}
            />
          </div>
        </>
      )}
    </div>
  );
}
