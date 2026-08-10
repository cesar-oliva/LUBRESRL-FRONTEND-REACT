import { useState, useEffect } from 'react';
import PageHeader from '@features/common/components/page_header_component';
import PaymentsTable from '@features/payments/components/payment_table_components';
import AddPaymentModal from '@features/payments/components/modals/add_payment_modal';
import DeletePaymentModal from '@features/payments/components/modals/delete_payment_modal';
import { usePaymentApi, deletePayment } from '@features/payments/apis/payment_api';
import ModalWrapper from '@components/wrapper_component';
import { getTenantFromHost } from '@hooks/use_tenant_hook';
import { PaymentType, PaymentPayload } from '@features/payments/types';


export default function PaymentsPage() {
  // ======== ESTADOS ========
  const tenant = getTenantFromHost(); // Tenant actual
  const [error, setError] = useState<string | null>(null); 
  const [statusMessage, setStatusMessage] = useState<string | null>(null); 


  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<PaymentType | null>(null);
  const [refreshTable, setRefreshTable] = useState(0);
  const { createPayment, updatePayment } = usePaymentApi();

  const handleAddPayment = async (newPayment: PaymentPayload) => {
    try {
      await createPayment(newPayment);
        setShowAddModal(false);
        setStatusMessage('Pago agregado correctamente.');
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Error al agregar pago');
      }
  };

    const handleDeletePayment = async (payment: PaymentType) => {
      try {
        await deletePayment(payment.id);
        setShowDeleteModal(false);
        setStatusMessage(`Pago ${payment.id} eliminado correctamente.`);
        setRefreshTable(prev => prev + 1);
      } catch (err) {
        setError('No se pudo eliminar el pago.');
      }
    };

    const handleUpdatePayment = async (updatedPaymentData: any) => {
      try {
        await updatePayment(updatedPaymentData.id, updatedPaymentData);
        setShowUpdateModal(false);
        setStatusMessage('Pago actualizado correctamente.');
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Error al actualizar pago');
      }
    };

    const openDeleteModal = (payment: PaymentType) => {
        setSelectedPayment(payment);
        setShowDeleteModal(true);
      };
    
    const openUpdateModal = (payment: PaymentType) => {
      setSelectedPayment(payment);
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
      setSelectedPayment(null);
    }
  }, [showUpdateModal]);

  return (
    <div className="container-fluid mt-4">
      <PageHeader
        title="Pagos"
        actions={
          <button
            type="button"
            className="btn btn-outline-success"
            onClick={() => setShowAddModal(true)}
          >
            <i className="fa-solid fa-add"></i> Agregar Pagos
          </button>
        }
      />

      {statusMessage && (
        <div className="alert alert-success">{statusMessage}</div>
      )}
      {error && <p>{error}</p>}

      <div className="card">
        <div className="card-body">
          {tenant && (
            <PaymentsTable
              onDelete={openDeleteModal}
              onUpdate={openUpdateModal}
              refreshKey={refreshTable}
            />
          )}
        </div>
      </div>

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
          document_number={selectedPayment.document_number}
          onCancel={() => setShowDeleteModal(false)}
          onDelete={() => handleDeletePayment(selectedPayment)}
        />
      </ModalWrapper>
    )}

    {showUpdateModal && selectedPayment && (
      <ModalWrapper onClose={() => setShowUpdateModal(false)}>
        <AddPaymentModal
          initialData={selectedPayment}
          onCancel={() => setShowUpdateModal(false)}
          onSuccess={(msg: string) => setStatusMessage(msg)}
          onSubmit={handleUpdatePayment}
        />
      </ModalWrapper>
    )}
    </div>
  );
}
