import { useState, useEffect } from 'react';
import PaymentsHeader from '@features/payments/components/payment_header_components';
import PaymentsTable from '@features/payments/components/payment_table_components';
import AddPaymentModal from '@features/payments/components/modals/add_payment_modal';
import DeletePaymentModal from '@features/payments/components/modals/delete_payment_modal';
import { usePaymentApi, deletePayment } from '@apis/payment_api';
import { ModalWrapper } from '@components/wrapper_component';
import useTenant from '@hooks/use_tenant_hook';
import { PaymentType, PaymentPayload } from '@features/payments/types';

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
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<PaymentType | null>(
    null
  );

  // API hooks
  const { createPayment, updatePayment, fetchPaymentsList } = usePaymentApi();

  // ======== FUNCIONES PRINCIPALES ========

  /**
   * loadPayments: Carga todos los pagos desde el backend
   */
  const loadPayments = async () => {
    try {
      setLoading(true);
      const data = await fetchPaymentsList();
      setPayments(data);
      setError(null);
    } catch (err) {
      setError('No se pudieron cargar los pagos.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleAddPayment: Agrega un pago y recarga la lista
   */
  const handleAddPayment = async (newPayment: PaymentPayload) => {
    try {
      const createdPayment = await createPayment(newPayment);
      setPayments((prev) => [...prev, createdPayment]);
      setShowAddModal(false);
      setStatusMessage('Pago agregado correctamente.');
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al agregar pago');
    }
  };

  /**
   * handleDeletePayment: Elimina un pagoy recarga la lista
   */
  const handleDeletePayment = async (payment: PaymentType) => {
    try {
      await deletePayment(payment.id);
      await loadPayments();
      setShowDeleteModal(false);
      setStatusMessage(`Pago ${payment.id} eliminado correctamente.`);
    } catch (err) {
      console.error('Error al eliminar pago:', err);
      setError('No se pudo eliminar el pago.');
    }
  };

  /**
   * handleUpdatepayment: actualiza un pago y recarga la lista
   */
  const handleUpdatePayment = async (updatedPaymentData: any) => {
    try {
      const updatedPayment = await updatePayment(
        updatedPaymentData.document_number,
        updatedPaymentData
      );
      setPayments((prev) =>
        prev.map((s) =>
          s.document_number === updatedPayment.document_number
            ? updatedPayment
            : s
        )
      );
      setShowUpdateModal(false);
      setStatusMessage('Pago actualizado correctamente.');
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al actualizar pago');
    }
  };

  /**
   * openDeleteModal: Abre el modal de eliminación de pago
   */
  const openDeleteModal = (payment: PaymentType) => {
    setSelectedPayment(payment); // Guardamos todo el proveedor
    setShowDeleteModal(true);
  };
  /**
   * openUpdateModal: Abre el modal de actualización de proveedor
   */
  const openUpdateModal = (payment: PaymentType) => {
    setSelectedPayment(payment);
    setShowUpdateModal(true);
  };

  // ======== USE EFFECT ========
  // Cargar pagos al montar la página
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

  useEffect(() => {
    if (!showUpdateModal) {
      setSelectedPayment(null);
    }
  }, [showUpdateModal]);

  // ======== RENDER ========
  return (
    <div className="container-fluid mt-4">
      {/* HEADER CON BOTONES CRUD */}
      <PaymentsHeader onAdd={() => setShowAddModal(true)} />

      {/* Mensajes de operación */}
      {statusMessage && (
        <div className="alert alert-success">{statusMessage}</div>
      )}
      {loading && <p>Cargando pagos...</p>}
      {error && <p>{error}</p>}

      {/* TABLA DE PROVEEDORES */}
      <div className="card">
        <div className="card-body">
          {!loading && !error && (
            <PaymentsTable
              payments={payments}
              onDelete={openDeleteModal}
              onUpdate={openUpdateModal}
            />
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
            id={selectedPayment.id}
            razon_social={selectedPayment.razon_social}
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
