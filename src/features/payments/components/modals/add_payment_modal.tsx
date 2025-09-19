import React, { useState, useEffect } from 'react';
import BaseModal from '@components/modals/BaseModal';
import TextInput from '@components/forms/TextInput';
import SelectInput from '@components/forms/SelectInput';
import {
  PaymentType,
  PaymentPayload,
  RegimenType,
} from '@features/payments/types';
import { getSupplierByDocumentNumber } from '@apis/supplier_api';

export interface PaymentFormProps {
  onSubmit: (data: PaymentPayload) => void;
  onCancel: () => void;
  onSuccess: (message: string) => void;
  initialData?: PaymentType;
}

export default function AddPaymentModal({
  onSubmit,
  onCancel,
  onSuccess,
  initialData,
}: PaymentFormProps) {
  const [formData, setFormData] = useState({
    id: 0,
    document_number: '',
    razon_social: '',
    tax_condition: '',
    issue_date: '',
    voucher_number: '',
    letter_type: '',
    code_place_of_issue: 0,
    amount: 0,
    taxable_base: 0,
    payment_method: '',
    tax_payer: '',
    receipt_type: '',
    is_processed: false,
  });

  const [loading, setLoading] = useState(true);
  const [cuitError, setCuitError] = useState('');
  const [regimenes, setRegimenes] = useState<RegimenType[]>([]);
  const [regimenSeleccionado, setRegimenSeleccionado] =
    useState<RegimenType | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});
  const [loadingCuit, setLoadingCuit] = useState(false);
  const buildPaymentPayload = (data: typeof formData): PaymentPayload => {
    return {
      document_number: data.document_number,
      issue_date: data.issue_date,
      voucher_number: data.voucher_number,
      amount: data.amount,
      taxable_base: data.taxable_base,
      receipt_type: data.receipt_type,
      letter_type: data.letter_type,
      payment_method: data.payment_method,
      code_place_of_issue: data.code_place_of_issue,
    };
  };

  // ===== Inicializar datos en modo edición =====
  useEffect(() => {
    if (!initialData) {
      setLoading(false);
      return;
    }

    setFormData((prev) => ({
      ...prev,
      id: 0,
      document_number: initialData.document_number || '',
      razon_social: initialData.razon_social || '',
      tax_condition: initialData.tax_condition || '',
      tax_payer: initialData.tax_payer || '',
      issue_date: new Date().toISOString().split('T')[0],
      voucher_number: initialData.voucher_number || '',
      receipt_type: initialData.receipt_type || '',
      letter_type: initialData.letter_type || '',
      code_place_of_issue: initialData.code_place_of_issue || 0,
      amount: initialData.amount || 0,
      taxable_base: initialData.taxable_base || 0,
      net_amount: initialData.net_amount || 0,
      payment_method: initialData.payment_method || '',
      is_processed: initialData.is_processed ?? true,
    }));
  }, [initialData]);

  // ===== Submit =====
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    try {
      const payload = buildPaymentPayload(formData);
      await onSubmit(payload);
      onSuccess(`Pago ${initialData ? 'actualizado' : 'agregado'} ✅`);
    } catch (err: any) {
      if (err.response?.data) {
        setFormErrors(err.response.data);
      } else {
        alert('Error inesperado al guardar el pago');
      }
    }
  };

  // ===== buscar proveedor por cuit =====

  const handleCuitBlur = async () => {
    const cuit = formData.document_number;
    if (!cuit) return;

    if (!/^\d{11}$/.test(cuit)) {
      setCuitError('CUIT inválido');
      return;
    }

    setLoadingCuit(true);
    try {
      const supplier = await getSupplierByDocumentNumber(cuit);

      // Setear datos
      setFormData((prev) => ({
        ...prev,
        razon_social: supplier.name || '',
        tax_condition: supplier.tax_condition?.name || '',
        tax_payer: supplier.document_type?.name || '',
      }));

      // Setear regímenes
      setRegimenes(supplier.regimens_detail || []);
      setRegimenSeleccionado(null); // resetear selección previa si hubo
      setCuitError('');
    } catch (error) {
      setCuitError('CUIT no encontrado');
      setFormData((prev) => ({
        ...prev,
        razon_social: '',
        tax_condition: '',
        tax_payer: '',
      }));
      setRegimenes([]);
      setRegimenSeleccionado(null);
    } finally {
      setLoadingCuit(false);
    }
  };

  if (loading) return <p>Cargando datos del formulario...</p>;

  return (
    <BaseModal
      title={initialData ? 'Editar Pago' : 'Crear Pago'}
      onCancel={onCancel}
    >
      {Object.keys(formErrors).length > 0 && (
        <div className="alert alert-danger m-2">
          {Object.entries(formErrors).map(([field, messages]) => (
            <div key={field}>
              <strong>{field}:</strong> {messages.join(', ')}
            </div>
          ))}
        </div>
      )}
      {loadingCuit && <p>Buscando datos del cliente...</p>}
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-3 pe-2">
            <TextInput
              label="Fecha de emisión"
              name="issue_date"
              type="date"
              value={formData.issue_date}
              onChange={(e) =>
                setFormData({ ...formData, issue_date: e.target.value })
              }
            />
          </div>
          <div className="col-md-3 pe-2">
            <TextInput
              label="CUIT"
              name="document_number"
              value={formData.document_number}
              onChange={(e) => {
                const newCuit = e.target.value;
                setFormData((prev) => ({
                  ...prev,
                  document_number: newCuit,
                  razon_social: '',
                  tax_condition: '',
                  tax_payer: '',
                }));
                setCuitError('');
              }}
              onBlur={handleCuitBlur}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleCuitBlur();
                }
              }}
              disabled={loadingCuit}
            />
            {cuitError && (
              <div
                className="text-danger mt-1"
                style={{ fontSize: '0.875rem' }}
              >
                {cuitError}
              </div>
            )}
          </div>
          <div className="col-md-6">
            <TextInput
              label="Razón Social"
              name="name"
              value={formData.razon_social}
              onChange={(e) =>
                setFormData({ ...formData, razon_social: e.target.value })
              }
              disabled={true}
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-3">
            <TextInput
              label="Condición frente al IVA"
              name="tax_condition"
              value={formData.tax_condition}
              onChange={(e) =>
                setFormData({ ...formData, tax_condition: e.target.value })
              }
              disabled={true}
            />
          </div>
          <div className="col-md-9 pe-2">
            <SelectInput
              label="Régimen"
              name="régimen"
              value={regimenSeleccionado?.code_regimen || ''}
              options={regimenes}
              getOptionValue={(d) => d.code_regimen}
              getOptionLabel={(d) => `${d.code_regimen}-${d.description}`}
              onChange={(selected) => {
                setRegimenSeleccionado(selected);
                setFormData((prev) => ({
                  ...prev,
                  regimen: selected.code_regimen,
                }));
              }}
            />
          </div>
        </div>

        <hr />
        {/* Regimen */}

        <hr />
        {/* Otros */}

        <hr />

        {/* Botones */}
        <div className="modal-footer d-flex justify-content-between">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            style={{ flex: 1, marginRight: '0.5rem' }}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            {initialData ? 'Actualizar' : 'Guardar'}
          </button>
        </div>
      </form>
    </BaseModal>
  );
}
