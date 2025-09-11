import { useState, useEffect } from 'react';
import SuppliersHeader from '@features/suppliers/components/supplier_header_components';
import SuppliersTable from '@features/suppliers/components/supplier_table_components';
import AddSupplierModal from '@features/suppliers/components/modals/add_supplier_modal';
import DeleteSupplierModal from '@features/suppliers/components/modals/delete_supplier_modal';
import UploadSupplierModal from '@features/suppliers/components/modals/upload_supplier_modal';
import UpdateSupplierModal from '@features/suppliers/components/modals/update_supplier_modal';
import SearchSupplierModal from '@features/suppliers/components/modals/search_supplier_modal';
import {
  useSupplierApi,
  deleteSupplier,
} from '@apis/supplier_api';
import { ModalWrapper } from '@components/wrapper_component';
import { SupplierFormValues } from '@features/suppliers/types/supplier_form_values_type';
import useTenant from '@hooks/use_tenant_hook';
import { SupplierType } from 'types/supplier_type';

/**
 * SuppliersPage: Página principal de proveedores.
 * Maneja la lista de proveedores y modales CRUD.
 */
export default function SuppliersPage() {
  // ======== ESTADOS ========
  const tenant = useTenant(); // Tenant actual
  const [suppliers, setSuppliers] = useState<SupplierType[]>([]); // Lista de proveedores
  const [loading, setLoading] = useState<boolean>(true); // Loading general
  const [error, setError] = useState<string | null>(null); // Error global
  const [statusMessage, setStatusMessage] = useState<string | null>(null); // Mensajes temporales de operación

  // Estados de modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<SupplierType | null>(
    null
  );

  // API hooks
  const { createSupplier, updateSupplier, fetchSuppliersList } =
    useSupplierApi();

  // ======== FUNCIONES PRINCIPALES ========

  /**
   * loadSuppliers: Carga todos los proveedores desde el backend
   */
  const loadSuppliers = async () => {
    try {
      setLoading(true);
      const data = await fetchSuppliersList();
      setSuppliers(data);
      setError(null);
    } catch (err) {
      setError('No se pudieron cargar los proveedores.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleAddSupplier: Agrega un proveedor y recarga la lista
   */
  const handleAddSupplier = async (newSupplier: SupplierFormValues) => {
    try {
      const supplierWithDate: SupplierType = {
        ...newSupplier,
        // date_updated: new Date().toISOString(),
      };
      const createdSupplier = await createSupplier(supplierWithDate);
      setSuppliers((prev) => [...prev, createdSupplier]);
      setShowAddModal(false);
      setStatusMessage('Proveedor agregado correctamente.');
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al agregar proveedor');
    }
  };

  /**
   * handleDeleteSupplier: Elimina un proveedor y recarga la lista
   */
  const handleDeleteSupplier = async (supplier: SupplierType) => {
    try {
      // Aquí llamás a la API usando el CUIT del proveedor
      await deleteSupplier(supplier.document_number);

      // Recarga la lista de proveedores
      await loadSuppliers();

      // Cierra el modal
      setShowDeleteModal(false);

      // Mensaje de éxito
      setStatusMessage(`Proveedor ${supplier.name} eliminado correctamente.`);
    } catch (err) {
      setError('No se pudo eliminar el proveedor.');
    }
  };
  /**
   * handleUpdateSupplier: actualiza un proveedor y recarga la lista
   */
  const handleUpdateSupplier = async (updatedSupplierData: any) => {
    try {
      // Llamada a la API usando document_number como ID
      const updatedSupplier = await updateSupplier(
        updatedSupplierData.document_number,
        updatedSupplierData
      );

      // Reemplazar el proveedor actualizado en la lista
      setSuppliers((prev) =>
        prev.map((s) =>
          s.document_number === updatedSupplier.document_number
            ? updatedSupplier
            : s
        )
      );

      setShowUpdateModal(false);
      setStatusMessage('Proveedor actualizado correctamente.');
      setError(null);
    } catch (err: any) {
      console.error('Error al actualizar proveedor:', err);
      setError(err.message || 'Error al actualizar proveedor');
    }
  };

  /**
   * handleUpload: Recibe un archivo para subir proveedores y recarga la lista
   */
  const handleUpload = async (file: File) => {
    setShowUploadModal(false);
    await loadSuppliers();
  };

  /**
   * handleSearch: Simulación de búsqueda por CUIT
   */
  const handleSearch = async (document_number: string) => {
    return {
      status: 'success',
      message: `Proveedor ${document_number} encontrado.`,
    };
  };

  /**
   * openDeleteModal: Abre el modal de eliminación de proveedor
   */
  const openDeleteModal = (supplier: SupplierType) => {
    setSelectedSupplier(supplier); // Guardamos todo el proveedor
    setShowDeleteModal(true);
  };
  /**
   * openUpdateModal: Abre el modal de actualización de proveedor
   */
  const openUpdateModal = (supplier: SupplierType) => {
    setSelectedSupplier(supplier);
    setShowUpdateModal(true);
  };

  // ======== USE EFFECT ========
  // Cargar proveedores al montar la página
  useEffect(() => {
    if (tenant) {
      loadSuppliers();
    } else {
      setError('No se detectó el tenant.');
      setLoading(false);
    }
  }, [tenant]);

  // Limpiar mensajes temporales de estado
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

  // ======== RENDER ========
  return (
    <div className="container-fluid mt-4">
      {/* HEADER CON BOTONES CRUD */}
      <SuppliersHeader
        onAdd={() => setShowAddModal(true)}
        onUpload={() => setShowUploadModal(true)}
        onSearch={() => setShowSearchModal(true)}
      />

      {/* Mensajes de operación */}
      {statusMessage && (
        <div className="alert alert-success">{statusMessage}</div>
      )}
      {loading && <p>Cargando proveedores...</p>}
      {error && <p>{error}</p>}

      {/* TABLA DE PROVEEDORES */}
      <div className="card">
        <div className="card-body">
          {!loading && !error && (
            <SuppliersTable
              suppliers={suppliers}
              onDelete={openDeleteModal}
              onUpdate={openUpdateModal}
            />
          )}
        </div>
      </div>

      {/* MODALES */}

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
            name={selectedSupplier.name} // Ahora pasamos el nombre
            cuit={selectedSupplier.document_number} // Y el CUIT
            onCancel={() => setShowDeleteModal(false)}
            onDelete={() => {
              handleDeleteSupplier(selectedSupplier);
            }}
          />
        </ModalWrapper>
      )}
      {showUpdateModal && selectedSupplier && (
        <ModalWrapper onClose={() => setShowUpdateModal(false)}>
          <UpdateSupplierModal
            initialData={selectedSupplier} // proveedor seleccionado
            onCancel={() => setShowUpdateModal(false)}
            onSuccess={(msg: string) => setStatusMessage(msg)}
             onSubmit={(updatedData) => handleUpdateSupplier(updatedData)}// <--- renombrado
          />
        </ModalWrapper>
      )}
      {showUploadModal && (
        <ModalWrapper onClose={() => setShowUploadModal(false)}>
          <UploadSupplierModal
            onCancel={() => setShowUploadModal(false)}
            onUpload={handleUpload}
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
