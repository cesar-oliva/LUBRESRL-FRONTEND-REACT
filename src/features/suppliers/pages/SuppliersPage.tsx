import { useState } from "react";
import SuppliersHeader from "../components/SuppliersHeader";
import SuppliersTable, { Supplier } from "../components/SuppliersTable";
import AddSupplierModal from "../components/modals/AddSupplierModal";
import DeleteSupplierModal from "../components/modals/DeleteSupplierModal";
import UploadSupplierModal from "../components/modals/UploadSupplierModal";
import SearchSupplierModal from "../components/modals/SearchSupplierModal";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [selectedSupplierCuit, setSelectedSupplierCuit] = useState<string | null>(null);

  // Agregar proveedor
  const handleAddSupplier = (newSupplier: Supplier) => {
    setSuppliers([...suppliers, { ...newSupplier, id: suppliers.length + 1 }]);
    setShowAddModal(false);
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

  return (
    <div className="container mt-4">
      <SuppliersHeader
        onAdd={() => setShowAddModal(true)}
        onUpload={() => setShowUploadModal(true)}
        onSearch={() => setShowSearchModal(true)}
      />

      <SuppliersTable suppliers={suppliers} onDelete={openDeleteModal} />

      {/* Add Supplier Modal */}
      {showAddModal && (
        <>
          <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={() => setShowAddModal(false)} />
          <div className="modal fade show" style={{ display: "block", zIndex: 1050 }} tabIndex={-1} role="dialog" aria-modal="true">
            <AddSupplierModal onSubmit={handleAddSupplier} onCancel={() => setShowAddModal(false)} />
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
