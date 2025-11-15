import React, { useState, useEffect } from 'react';
import BaseModal from '@components/modals/base_modal';
import TextInput from '@components/forms/text_input';
import SelectInput from '@components/forms/select_input';
import { ReceiptType, PaymentPayload, PaymentType, RegimenType, RetentionType } from '@features/payments/types/';
import { getSupplierByDocumentNumber } from '@features/suppliers/apis/supplier_api';
import { useReceiptTypeApi } from '@features/payments/apis/receipt_type_api';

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
    document_type: { id: 0, name: '' },
    document_number: '',
    razon_social: '',
    tax_condition: '',
    issue_date: '',
    voucher_number: '',
    letter_type: 'A',
    place_of_issue: 0,
    amount: 0,
    taxable_base: 0,
    net_amount:0,
    payment_method: '',
    tax_payer: '',
    receipt_type: { id: 0, name: '' },
    is_processed: false,
    supplier_withholdings: [] as { withholding: number; tax_detail: any }[],
  });

  const [loading, setLoading] = useState(true);
  const [deducibleGanancia, setDeducibleGanancia] = useState(0);
  const [cuitError, setCuitError] = useState('');
  const [regimenes, setRegimenes] = useState<RegimenType[]>([]);
  const [regimenSeleccionado, setRegimenSeleccionado] =
    useState<RegimenType | null>(null);
  const [amountDisplay, setAmountDisplay] = useState("");
  const [taxableBaseDisplay, setTaxableBaseDisplay] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});
  const [receiptTypes, setReceiptTypes] = useState<ReceiptType[]>([]);
  const [loadingCuit, setLoadingCuit] = useState(false);
  const [retentions, setRetentions] = useState<RetentionType[]>([]);
  const [netAmount, setNetAmount] = useState<number>(formData.net_amount);
  const buildPaymentPayload = (data: typeof formData): PaymentPayload => {
    return {
      supplier: data.document_number,
      issue_date: data.issue_date,
      voucher_number: data.voucher_number,
      amount: data.amount,
      taxable_base: data.taxable_base,
      receipt_type: data.receipt_type.id,
      letter_type: data.letter_type,
      payment_method: data.payment_method,
      place_of_issue: data.place_of_issue,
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
      document_type: initialData.document_type || { id: 0, name: '' },
      document_number: initialData.document_number || '',
      razon_social: initialData.razon_social || '',
      tax_condition: initialData.tax_condition || '',
      tax_payer: initialData.tax_payer || '',
      issue_date: new Date().toISOString().split('T')[0],
      voucher_number: initialData.voucher_number || '',
      receipt_type: initialData.receipt_type || { id: 0, name: '' },
      letter_type: initialData.letter_type || 'A',
      place_of_issue: initialData.place_of_issue || 1,
      amount: initialData.amount || 0,
      taxable_base: initialData.taxable_base || 0,
      net_amount: initialData.net_amount || 0,
      payment_method: initialData.payment_method || '',
      is_processed: initialData.is_processed ?? true,
      supplier_withholdings: [] as { withholding: number; tax_detail: any }[],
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
      console.log(supplier)
      setFormData((prev) => ({
        ...prev,
        supplier: supplier.id,
        razon_social: supplier.name || '',
        tax_condition: supplier.tax_condition_choice?.name || '',
        tax_payer: supplier.document_type?.name || '',
        supplier_withholdings: supplier.withholdings.withholding || [],
      }));

      // Setear regímenes
      setRegimenes(supplier.regimens_details || []);
      setRegimenSeleccionado(null); // resetear selección previa si hubo
      setCuitError('');
    } catch (error) {
      setCuitError('CUIT no encontrado');
      setFormData((prev) => ({
        ...prev,
        razon_social: '',
        tax_condition: '',
        tax_payer: '',
        supplier_withholdings: [],
      }));
      setRegimenes([]);
      setRegimenSeleccionado(null);
    } finally {
      setLoadingCuit(false);
    }
  };

  // ===== Carga inicial de datos =====
    useEffect(() => {
      const loadData = async () => {
        setLoading(true);
        try {
          const { fetchReceiptTypesList } = useReceiptTypeApi();
  
          const [receiptsData] =
            await Promise.all([
              fetchReceiptTypesList(),
            ]);
  
          setReceiptTypes(receiptsData);

        } catch (err: any) {
          alert('Error inesperado al cargar datos del formulario');
        } finally {
          setLoading(false);
        }
      };
      loadData();
    }, []);


  useEffect(() => {
    if (initialData?.amount) {
      setAmountDisplay(initialData.amount.toString());
    }
  }, [initialData]);

    // ===== Cálculo de retenciones =====

  useEffect(() => {
    if (initialData?.taxable_base) {
      setAmountDisplay(initialData.taxable_base.toString());
    }
  }, [initialData]);

  useEffect(() => {
  if (!regimenSeleccionado && !regimenes.length) return; // opcional

  if (!formData.amount && !formData.taxable_base) return;

  // Usamos el taxable_base o amount
  const base = formData.taxable_base || formData.amount;

  // Calculamos retenciones desde supplier.withholdings
  const calculated = (formData.supplier_withholdings || []).map((w: any) => {
  const rate = parseFloat(w.tax_detail.default_tax_rate) || 0;
  return {
    id: w.withholding,
    name: `Retención ${w.withholding_name}`,
    rate, // <-- obligatorio
    amount: Math.round((base * rate) / 100 * 100) / 100,
    tax_detail: w.tax_detail,
  };
});

  setRetentions(calculated);

  // Calculamos neto
  const totalRetentions = calculated.reduce((acc, r) => acc + r.amount, 0);
  setNetAmount((formData.amount || 0) - totalRetentions);

}, [formData.amount, formData.taxable_base, formData.supplier_withholdings]);

  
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
              {formErrors.tax_condition && (
              <div className="text-danger">
                {formErrors.tax_condition.join(", ")}
              </div>
            )}
          </div>
        </div>

        <div className="row">
          <div className="col-md-12 pe-2">
            <SelectInput
              label="Régimen"
              name="régimen"
              value={regimenSeleccionado?.code_regimen || ''}
              options={regimenes}
              getOptionValue={(d) => d.code_regimen}
              getOptionLabel={(d) => `${d.code_regimen} - ${d.description}`}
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
        {/* Form pyment */}
        <div className="row">
          <div className="col-md-6 pe-2">
            <SelectInput
              label="Tipo de Recibo"
              name="receipt_type"
              value={formData.receipt_type?.id ?? 0}
              options={receiptTypes}
              getOptionValue={(d) => d.id}
              getOptionLabel={(d) => `${d.id} - ${d.name}`}
              onChange={(sel) =>
                setFormData({ ...formData, receipt_type: sel })
              }
            />
          </div>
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
              label="Número"
              name="voucher_number"
              type="text"
              value={formData.voucher_number}
              onChange={(e) =>
                setFormData({ ...formData, voucher_number: e.target.value })
              }
            />
          </div>
        </div>
        
        <hr />
        {/* Otros */}
        <div className="row">
          <div className="col-md-4">
            <TextInput
              label="Monto Total"
              name="amount"
              value={amountDisplay}
              onChange={(e) => {
                const value = e.target.value;

                // permitimos números, comas y puntos
                const cleanValue = value.replace(/[^0-9.,]/g, "");

                // lo mostramos tal cual mientras escribe
                setAmountDisplay(cleanValue);
              }}
              onBlur={() => {
                if (!amountDisplay) return;

                // Normalizamos coma → punto para parsear
                const normalized = amountDisplay.replace(",", ".");
                const numericValue = parseFloat(normalized);

                if (!isNaN(numericValue)) {
                  // guardamos en formData como número
                  setFormData({
                    ...formData,
                    amount: numericValue,
                  });

                  // formateamos para mostrar en el input
                  const formatted = new Intl.NumberFormat("es-AR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }).format(numericValue);

                  setAmountDisplay(`$${formatted}`);
                } else {
                  setAmountDisplay("");
                  setFormData({
                    ...formData,
                    amount: 0,
                  });
                }
              }}
              onFocus={() => {
                // al volver a editar, mostramos el número crudo
                setAmountDisplay(formData.amount ? formData.amount.toString() : "");
              }}
            />
          </div>
          <div className="col-md-4">
            <TextInput
              label="Base imponible"
              name="taxable_base"
              value={taxableBaseDisplay}
              onChange={(e) => {
                const value = e.target.value;

                // permitimos números, comas y puntos
                const cleanValue = value.replace(/[^0-9.,]/g, "");

                // lo mostramos tal cual mientras escribe
                setTaxableBaseDisplay(cleanValue);
              }}
              onBlur={() => {
                if (!taxableBaseDisplay) return;

                // Normalizamos coma → punto para parsear
                const normalized = taxableBaseDisplay.replace(",", ".");
                const numericValue = parseFloat(normalized);

                if (!isNaN(numericValue)) {
                  // guardamos en formData como número
                  setFormData({
                    ...formData,
                    taxable_base: numericValue,
                  });

                  // formateamos para mostrar en el input
                  const formatted = new Intl.NumberFormat("es-AR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }).format(numericValue);

                  setTaxableBaseDisplay(`$ ${formatted}`);
                } else {
                  setTaxableBaseDisplay("");
                  setFormData({
                    ...formData,
                    taxable_base: 0,
                  });
                }
              }}
              onFocus={() => {
                // al volver a editar, mostramos el número crudo
                setTaxableBaseDisplay(formData.taxable_base ? formData.taxable_base.toString() : "");
              }}
            />
          </div>
          <div className="col-md-4 pe-2">
            <TextInput
              label="Deducible Ganancia"
              name="deducible"
              value={deducibleGanancia.toString()}
              onChange={(e) => setDeducibleGanancia(parseFloat(e.target.value) || 0)}
            />
          </div>
        </div>
        <hr />
        {/* Aqui quiero agregar el detalle de la o las retenciones */}
        <div className="row mt-3">
          <div className="col-12">
            <h5>Detalle de Retenciones</h5>
            {retentions.length === 0 ? (
              <p>No hay retenciones aplicables.</p>
            ) : (
              <table className="table table-bordered">
                <thead>
                  <tr className="text-center">
                    <th>Retención</th>
                    <th>% Alícuota</th>
                    <th>Importe</th>
                  </tr>
                </thead>
                <tbody>
                  {withholding.map((r) => (
                    <tr key={r.id}>
                      <td>{r.name}</td>
                      <td>{r.rate} %</td>
                      <td>$ {r.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* Monto neto separado debajo de la tabla */}
          </div>
        </div>
        <div className="col-md-4 pe-2">
            <TextInput
              label="Forma de Pago"
              value={formData.payment_method}
              onChange={(e) =>
                setFormData({ ...formData, payment_method: e.target.value })
              }
            />
        </div>
        <hr />
        <div className="row">
          <div className="d-flex justify-content-end mt-2 py-2">
            <strong>Monto Neto:</strong>$ {netAmount.toFixed(2)}
          </div>
        </div>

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
