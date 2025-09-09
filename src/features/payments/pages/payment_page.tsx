import { useState, useEffect } from 'react';
import PaymentsHeader from '@features/payments/components/payment_header_components';
import PaymentsTable from '@features/payments/components/payment_table_components';
import AddPaymentModal from '@features/payments/components/modals/add_payment_modal';
import DeletePaymentModal from '@features/payments/components/modals/delete_payment_modal';
import { usePaymentApi, deletePayment } from '@apis/payment_api';
import { ModalWrapper } from '@components/wrapper_component';
import { PaymentFormValues } from '@features/payments/types/payment_form_values_type';
import useTenant from '@hooks/use_tenant_hook';
import { PaymentType } from 'types/payment_type';

/**
 * PaymentPage: Página principal de pagos.
 * Maneja la lista de pagos y modales CRUD.
 */
export default function PaymentsPage() {
  // ======== ESTADOS ========
  const tenant = useTenant(); // Tenant actual
  const [payments, setPayments] = useState<PaymentType[]>([]); // Lista de pagos
  const [loading, setLoading] = useState<boolean>(true); // Loading general
  const [error, setError] = useState<string | null>(null); // Error global
  const [statusMessage, setStatusMessage] = useState<string | null>(null); // Mensajes temporales de operación

  // Estados de modales
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<PaymentType | null>(
    null
  );

  // API hooks
  const { createPayment, fetchPaymentsList } = usePaymentApi();

  // ======== FUNCIONES PRINCIPALES ========

  /**
   * loadSuppliers: Carga todos los proveedores desde el backend
   */
  const loadPayments = async () => {
    try {
      setLoading(true);
      const data = await fetchPaymentsList();
      setPayments(data);
      setError(null);
    } catch (err) {
      console.error('Error al obtener pagos:', err);
      setError('No se pudieron cargar los pagos.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleAddSupplier: Agrega un proveedor y recarga la lista
   */
  const handleAddPayment = async (newPayment: PaymentFormValues) => {
    try {
      const paymentWithDate: PaymentType = {
        ...newPayment,
        // date_updated: new Date().toISOString(),
      };
      const createdPayment = await createPayment(paymentWithDate);
      setPayments((prev) => [...prev, createdPayment]);
      setShowAddModal(false);
      setStatusMessage('Pago agregado correctamente.');
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al agregar pago');
    }
  };

  /**
   * handleDeleteSupplier: Elimina un proveedor y recarga la lista
   */
  const handleDeletePayment = async (payment: PaymentType) => {
    try {
      // Aquí llamás a la API usando el CUIT del proveedor
      await deletePayment(payment.id);

      // Recarga la lista de proveedores
      await loadPayments();

      // Cierra el modal
      setShowDeleteModal(false);

      // Mensaje de éxito
      setStatusMessage(`Pago ${payment.id} eliminado correctamente.`);
    } catch (err) {
      console.error('Error al eliminar pago:', err);
      setError('No se pudo eliminar el pago.');
    }
  };

  /**
   * openDeleteModal: Abre el modal de eliminación de proveedor
   */
  const openDeleteModal = (payment: PaymentType) => {
    setSelectedPayment(payment); // Guardamos todo el proveedor
    setShowDeleteModal(true);
  };

  // ======== USE EFFECT ========
  // Cargar proveedores al montar la página
  useEffect(() => {
    if (tenant) {
      loadPayments();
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

  // ======== RENDER ========
  return (
    <div className="container-fluid mt-4">
      {/* HEADER CON BOTONES CRUD */}
      <PaymentsHeader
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
            <PaymentsTable payments={payments} onDelete={openDeleteModal} />
          )}
        </div>
      </div>

      {/* MODALES */}

      {showAddModal && (
        <ModalWrapper onClose={() => setShowAddModal(false)}>
          <AddPaymentModal
            onSubmit={handleAddPayment}
            onCancel={() => setShowAddModal(false)}
            onSuccess={(msg: string) => setStatusMessage(msg)}
          />
        </ModalWrapper>
      )}

      {showDeleteModal && selectedPayment && (
        <ModalWrapper onClose={() => setShowDeleteModal(false)}>
          <DeletePaymentModal
            id={selectedPayment.id} // Y el CUIT
            onCancel={() => setShowDeleteModal(false)}
            onDelete={() => {
              handleDeletePayment(selectedPayment);
            }}
          />
        </ModalWrapper>
      )}
    </div>
  );
}
