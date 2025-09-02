import { useState, useEffect } from "react";
import SuppliersHeader from "@features/suppliers/components/supplier_header_components";
import SuppliersTable from "@features/suppliers/components/supplier_table_components";
import AddSupplierModal from "@features/suppliers/components/modals/add_supplier_modal";
import DeleteSupplierModal from "@features/suppliers/components/modals/delete_supplier_modal";
import UploadSupplierModal from "@features/suppliers/components/modals/upload_supplier_modal";
import SearchSupplierModal from "@features/suppliers/components/modals/search_supplier_modal";
import { useSupplierApi, deleteSupplier } from "@apis/supplier_api";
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
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<SupplierType | null>(null);

  // API hooks
  const { createSupplier, fetchSuppliers } = useSupplierApi();

  // ======== FUNCIONES PRINCIPALES ========

  /**
   * loadSuppliers: Carga todos los proveedores desde el backend
   */
  const loadSuppliers = async () => {
    try {
      setLoading(true);
      const data = await fetchSuppliers();
      setSuppliers(data);
      setError(null);
    } catch (err) {
      console.error("Error al obtener proveedores:", err);
      setError("No se pudieron cargar los proveedores.");
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleAddSupplier: Agrega un proveedor y recarga la lista
   */
  const handleAddSupplier = async (newSupplier: SupplierType) => {
    try {
      // createSupplier devuelve el proveedor recién creado
      const createdSupplier = await createSupplier(newSupplier);
      console.log(createdSupplier);

      // Añadimos el proveedor directamente al estado local
      setSuppliers(prev => [...prev, createdSupplier]);

      setShowAddModal(false);
      setStatusMessage("Proveedor agregado correctamente.");
      setError(null);
    } catch (err: any) {
      return err.message || "Error al agregar proveedor";
    }
  };

  /**
   * handleDeleteSupplier: Elimina un proveedor y recarga la lista
   */
  const handleDeleteSupplier = async (supplier: SupplierType) => {
    try {
      // Aquí llamás a la API usando el CUIT del proveedor
      await deleteSupplier(supplier.cuit);

      // Recarga la lista de proveedores
      await loadSuppliers();

      // Cierra el modal
      setShowDeleteModal(false);

      // Mensaje de éxito
      setStatusMessage(`Proveedor ${supplier.name} eliminado correctamente.`);
    } catch (err) {
      console.error("Error al eliminar proveedor:", err);
      setError("No se pudo eliminar el proveedor.");
    }
  };

  /**
   * handleUpload: Recibe un archivo para subir proveedores y recarga la lista
   */
  const handleUpload = async (file: File) => {
    console.log("Archivo subido:", file);
    setShowUploadModal(false);
    await loadSuppliers();
  };

  /**
   * handleSearch: Simulación de búsqueda por CUIT
   */
  const handleSearch = async (cuit: string) => {
    return { status: "success", message: `Proveedor ${cuit} encontrado.` };
  };

  /**
   * openDeleteModal: Abre el modal de eliminación de proveedor
   */
  const openDeleteModal = (supplier: SupplierType) => {
    setSelectedSupplier(supplier);  // Guardamos todo el proveedor
    setShowDeleteModal(true);
  };

  // ======== USE EFFECT ========
  // Cargar proveedores al montar la página
  useEffect(() => {
    if (tenant) {
      loadSuppliers();
    } else {
      setError("No se detectó el tenant.");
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
      {statusMessage && <div className="alert alert-success">{statusMessage}</div>}
      {loading && <p>Cargando proveedores...</p>}
      {error && <p>{error}</p>}

      {/* TABLA DE PROVEEDORES */}
      <div className="card">
        <div className="card-body">
          {!loading && !error && (
            <SuppliersTable suppliers={suppliers} onDelete={openDeleteModal} />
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
            name={selectedSupplier.name}     // Ahora pasamos el nombre
            cuit={selectedSupplier.cuit}     // Y el CUIT
            onCancel={() => setShowDeleteModal(false)}
            onDelete={() => {
              handleDeleteSupplier(selectedSupplier);
            }}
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

/**
 * ModalWrapper: Componente reutilizable para modales
 * Añade backdrop y posicionamiento para todos los modales
 */
interface ModalWrapperProps {
  children: React.ReactNode;
  onClose: () => void;
}
function ModalWrapper({ children, onClose }: ModalWrapperProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
        className="modal fade show"
        style={{ display: "block", zIndex: 1050 }}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </>
  );
}
