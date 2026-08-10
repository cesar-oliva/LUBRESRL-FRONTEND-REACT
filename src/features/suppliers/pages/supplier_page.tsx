import { useState, useEffect } from 'react';
import PageHeader from '@features/common/components/page_header_component';
import SuppliersTable from '@features/suppliers/components/supplier_table_components';
import AddSupplierModal from '@features/suppliers/components/modals/add_supplier_modal';
import DeleteSupplierModal from '@features/suppliers/components/modals/delete_supplier_modal';
import UploadSupplierModal from '@features/suppliers/components/modals/upload_supplier_modal';
import SearchSupplierModal from '@features/suppliers/components/modals/search_supplier_modal';
import { useSupplierApi, deleteSupplier } from '@features/suppliers/apis/supplier_api';
import ModalWrapper from '@components/wrapper_component';
import { getTenantFromHost } from '@hooks/use_tenant_hook';
import { SupplierType, SupplierApiPayload } from '@features/suppliers/types';

export default function SuppliersPage() {
  const tenant = getTenantFromHost();
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<SupplierType | null>(null);
  const [refreshTable, setRefreshTable] = useState(0);
  const { createSupplier, updateSupplier } = useSupplierApi();

  const handleAddSupplier = async (newSupplier: SupplierApiPayload) => {
    try {
      await createSupplier(newSupplier);
      setShowAddModal(false);
      setStatusMessage('Proveedor agregado correctamente.');
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al agregar proveedor');
    }
  };

  const handleDeleteSupplier = async (supplier: SupplierType) => {
    try {
      await deleteSupplier(supplier.document_number);
      setShowDeleteModal(false);
      setStatusMessage(`Proveedor ${supplier.name} eliminado correctamente.`);
      setRefreshTable(prev => prev + 1);
    } catch (err) {
      setError('No se pudo eliminar el proveedor.');
    }
  };

  const handleUpdateSupplier = async (updatedSupplierData: any) => {
    try {
      await updateSupplier(updatedSupplierData.document_number, updatedSupplierData);
      setShowUpdateModal(false);
      setStatusMessage('Proveedor actualizado correctamente.');
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al actualizar proveedor');
    }
  };

  const handleUpload = async () => {
    setShowUploadModal(false);
    setStatusMessage('Archivo procesado correctamente.');
  };

  const handleSearch = async (document_number: string) => {
    return {
      status: 'success',
      message: `Proveedor ${document_number} encontrado.`,
    };
  };

  const openDeleteModal = (supplier: SupplierType) => {
    setSelectedSupplier(supplier);
    setShowDeleteModal(true);
  };

  const openUpdateModal = (supplier: SupplierType) => {
    setSelectedSupplier(supplier);
    setShowUpdateModal(true);
  };

  useEffect(() => {
    if (!tenant) {
      setError('No se detectó el tenant.');
    }
  }, [tenant]);

  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => setStatusMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  useEffect(() => {
    if (!showUpdateModal) {
      setSelectedSupplier(null);
    }
  }, [showUpdateModal]);

  return (
    <div className="container-fluid mt-4">
      <PageHeader
        title="Proveedores"
        actions={
          <>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowSearchModal(true)}
            >
              <i className="fa-solid fa-search"></i> Consultar Proveedor
            </button>
            <button
              type="button"
              className="btn btn-outline-success"
              onClick={() => setShowAddModal(true)}
            >
              <i className="fa-solid fa-add"></i> Agregar Proveedor
            </button>
            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={() => setShowUploadModal(true)}
            >
              <i className="fa-solid fa-cloud-arrow-up"></i> Actualizar Alicuota
            </button>
          </>
        }
      />

      {statusMessage && (
        <div className="alert alert-success">{statusMessage}</div>
      )}
      {error && <p>{error}</p>}

      <div className="card">
        <div className="card-body">
          {tenant && (
            <SuppliersTable
              onDelete={openDeleteModal}
              onUpdate={openUpdateModal}
              refreshKey={refreshTable}
            />
          )}
        </div>
      </div>

      {showAddModal && (
        <ModalWrapper onClose={() => setShowAddModal(false)}>
          <AddSupplierModal
            onSubmit={handleAddSupplier}
            onCancel={() => setShowAddModal(false)}
            onSuccess={(msg: string) => setStatusMessage(msg)}
          />
        </ModalWrapper>
      )}

      {showDeleteModal && selectedSupplier && (
        <ModalWrapper onClose={() => setShowDeleteModal(false)}>
          <DeleteSupplierModal
            name={selectedSupplier.name}
            cuit={selectedSupplier.document_number}
            onCancel={() => setShowDeleteModal(false)}
            onDelete={() => handleDeleteSupplier(selectedSupplier)}
          />
        </ModalWrapper>
      )}

      {showUpdateModal && selectedSupplier && (
        <ModalWrapper onClose={() => setShowUpdateModal(false)}>
          <AddSupplierModal
            initialData={selectedSupplier}
            onCancel={() => setShowUpdateModal(false)}
            onSuccess={(msg: string) => setStatusMessage(msg)}
            onSubmit={handleUpdateSupplier}
          />
        </ModalWrapper>
      )}

      {showUploadModal && (
        <ModalWrapper onClose={() => setShowUploadModal(false)}>
          <UploadSupplierModal
            onCancel={() => setShowUploadModal(false)}
            onSuccess={handleUpload}
          />
        </ModalWrapper>
      )}

      {showSearchModal && (
        <ModalWrapper onClose={() => setShowSearchModal(false)}>
          <SearchSupplierModal
            onCancel={() => setShowSearchModal(false)}
            onSearch={handleSearch}
          />
        </ModalWrapper>
      )}
    </div>
  );
}
