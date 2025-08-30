import { useState, useEffect } from "react";
import SuppliersHeader from "@features/suppliers/components/supplier_header_components";
import SuppliersTable from "@features/suppliers/components/supplier_table_components";
import { SupplierTypes } from 'types/supplier_type';
import AddSupplierModal from "@features/suppliers/components/modals/add_supplier_modal";
import DeleteSupplierModal from "@features/suppliers/components/modals/delete_supplier_modal";
import UploadSupplierModal from "@features/suppliers/components/modals/upload_supplier_modal";
import SearchSupplierModal from "@features/suppliers/components/modals/search_supplier_modal";
import { useSupplierApi } from "@apis/supplier_api";
import useTenant from '@hooks/use_tenant_hook';

export default function SuppliersPage() {
  const tenant = useTenant(); // ✅ Aquí sí se puede usar

  const [suppliers, setSuppliers] = useState<SupplierTypes[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [selectedSupplierCuit, setSelectedSupplierCuit] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { createSupplier, fetchSuppliers } = useSupplierApi();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);


  useEffect(() => {
    const loadSuppliers = async () => {
      try {
        const data = await fetchSuppliers(); 
        setSuppliers(data);
      } catch (err) {
        console.error("Error al obtener proveedores:", err);
        setError("No se pudieron cargar los proveedores.");
      } finally {
        setLoading(false);
      }
    };

    if (tenant) {
      loadSuppliers();
    } else {
      setError("No se detectó el tenant.");
      setLoading(false);
    }
  }, [tenant]);

  // Agregar proveedor

  const handleAddSupplier = async (newSupplier: SupplierTypes) => {
    try {
      // Intentamos crear el proveedor con la API
      const createdSupplier = await createSupplier(newSupplier);

      // Actualizamos la lista de proveedores
      setSuppliers([...suppliers, createdSupplier]);

      // Cerramos el modal
      setShowAddModal(false);

      // Mostramos mensaje de éxito en la página
      setStatusMessage("Proveedor agregado correctamente.");

      // Limpiamos posibles errores previos
      setError(null);

      // Retornamos undefined para indicar éxito
      return undefined;

    } catch (error: any) {
      // Si hay error, retornamos el mensaje para que el modal lo muestre
      return error.message || "Error al agregar proveedor";
    }
  };

  // Eliminar proveedor
  const handleDeleteSupplier = (cuit: string) => {
    setSuppliers(suppliers.filter((s) => s.cuit !== cuit));
  };

  // Abrir modal eliminar
  const openDeleteModal = (cuit: string) => {
    setSelectedSupplierCuit(cuit);
    setShowDeleteModal(true);
  };

  // Subir archivo
  const handleUpload = (file: File) => {
    console.log("Archivo subido:", file);
    setShowUploadModal(false);
    // Aquí podés agregar lógica para actualizar suppliers desde el archivo
  };

  // Búsqueda
  const handleSearch = async (cuit: string) => {
    // Simulación de búsqueda, reemplazar con fetch o Axios
    return { status: "success", message: `Proveedor ${cuit} encontrado.` };
  };

  useEffect(() => {
    if (statusMessage) {
      const timer = setTimeout(() => setStatusMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [statusMessage]);

  return (
    <div className="container-fluid mt-4">
          <SuppliersHeader
            onAdd={() => setShowAddModal(true)}
            onUpload={() => setShowUploadModal(true)}
            onSearch={() => setShowSearchModal(true)}
          />
          {statusMessage && (
            <div className="alert alert-success">
              {statusMessage}
            </div>
          )}
          {loading && <p>Cargando proveedores...</p>}
          {error && <p>{error}</p>}
          <div className="card">
            <div className="card-body">
              {!loading && !error && <SuppliersTable suppliers={suppliers} onDelete={openDeleteModal} />}
            </div>
          </div>
      {/* Add Supplier Modal */}
      {showAddModal && (
        <>
          <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={() => setShowAddModal(false)} />
          <div className="modal fade show" style={{ display: "block", zIndex: 1050 }} tabIndex={-1} role="dialog" aria-modal="true">
            <AddSupplierModal onSubmit={handleAddSupplier} onCancel={() => setShowAddModal(false)} onSuccess={(msg: string) => setStatusMessage(msg)}/>
          </div>
        </>
      )}

      {/* Delete Supplier Modal */}
      {showDeleteModal && selectedSupplierCuit !== null && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ zIndex: 1040 }}
            onClick={() => setShowDeleteModal(false)}
          />
          <div
            className="modal fade show"
            style={{ display: "block", zIndex: 1050 }}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
          >
            <DeleteSupplierModal
              message="¿Estás seguro que querés eliminar este proveedor?"
              onCancel={() => setShowDeleteModal(false)}
              onDelete={() => {
                handleDeleteSupplier(selectedSupplierCuit);
                setShowDeleteModal(false);
                setSelectedSupplierCuit(null);
              }}
            />
          </div>
        </>
      )}

      {/* Upload Supplier Modal */}
      {showUploadModal && (
        <>
          <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={() => setShowUploadModal(false)} />
          <div className="modal fade show" style={{ display: "block", zIndex: 1050 }} tabIndex={-1} role="dialog" aria-modal="true">
            <UploadSupplierModal onCancel={() => setShowUploadModal(false)} onUpload={handleUpload} />
          </div>
        </>
      )}

      {/* Search Supplier Modal */}
      {showSearchModal && (
        <>
          <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={() => setShowSearchModal(false)} />
          <div className="modal fade show" style={{ display: "block", zIndex: 1050 }} tabIndex={-1} role="dialog" aria-modal="true">
            <SearchSupplierModal onCancel={() => setShowSearchModal(false)} onSearch={handleSearch} />
          </div>
        </>
      )}
    </div>
  );
}
