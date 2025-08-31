import React, { useState, useEffect } from "react";

interface IIBB {
  jurisdiction: string;
  rate: string;
  amount: string;
}

interface IncomeTax {
  regime: string;
  minimum: string;
  amount: string;
}

interface WithholdingModalProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  onSuccess: (message: string) => void;
  initialData?: any;
}

export default function AddWithholdingModal({ onSubmit, onCancel, onSuccess, initialData }: WithholdingModalProps) {
  const [date, setDate] = useState(initialData?.date || "");
  const [documentType, setDocumentType] = useState(initialData?.documentType || "80");
  const [cuit, setCuit] = useState(initialData?.cuit || "");
  const [supplier, setSupplier] = useState(initialData?.supplier || "");
  const [address, setAddress] = useState(initialData?.address || "");
  const [number, setNumber] = useState(initialData?.number || "");
  const [taxRate, setTaxRate] = useState(initialData?.taxRate || "");
  const [receiptType, setReceiptType] = useState(initialData?.receiptType || "99");
  const [letter, setLetter] = useState(initialData?.letter || " ");
  const [placeOfIssue, setPlaceOfIssue] = useState(initialData?.placeOfIssue || "0001");
  const [receiptNumber, setReceiptNumber] = useState(initialData?.receiptNumber || "");
  const [amount, setAmount] = useState(initialData?.amount || "");
  const [base, setBase] = useState(initialData?.base || "");
  const [total, setTotal] = useState(initialData?.total || "");

  const [iibb, setIibb] = useState<IIBB>(initialData?.iibb || { jurisdiction: "", rate: "", amount: "" });
  const [incomeTax, setIncomeTax] = useState<IncomeTax>(initialData?.incomeTax || { regime: "", minimum: "", amount: "" });

  const [applyIIBB, setApplyIIBB] = useState(initialData?.applyIIBB || false);
  const [applyIncomeTax, setApplyIncomeTax] = useState(initialData?.applyIncomeTax || false);
  const [message, setMessage] = useState<string | null>(null);

  // Calcular total retenido automáticamente
  useEffect(() => {
    const iibbAmount = applyIIBB ? parseFloat(iibb.amount || "0") : 0;
    const incomeAmount = applyIncomeTax ? parseFloat(incomeTax.amount || "0") : 0;
    setTotal((iibbAmount + incomeAmount).toFixed(2));
  }, [iibb, incomeTax, applyIIBB, applyIncomeTax]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    try {
      const payload = {
        date,
        documentType,
        cuit,
        supplier,
        address,
        number,
        taxRate,
        receiptType,
        letter,
        placeOfIssue,
        receiptNumber,
        amount,
        base,
        total,
        iibb: applyIIBB ? iibb : null,
        incomeTax: applyIncomeTax ? incomeTax : null,
      };

      console.log("Payload a enviar:", payload);

      await onSubmit(payload);
      onSuccess("Retención creada con éxito");

      // Resetear campos
      setDate("");
      setDocumentType("80");
      setCuit("");
      setSupplier("");
      setAddress("");
      setNumber("");
      setTaxRate("");
      setReceiptType("99");
      setLetter(" ");
      setPlaceOfIssue("0001");
      setReceiptNumber("");
      setAmount("");
      setBase("");
      setTotal("");
      setIibb({ jurisdiction: "", rate: "", amount: "" });
      setIncomeTax({ regime: "", minimum: "", amount: "" });
      setApplyIIBB(false);
      setApplyIncomeTax(false);

      onCancel();
    } catch (err: any) {
      setMessage(err?.message || "Error desconocido");
    }
  };

  return (
    <>
      {message && <div className="alert alert-info mt-2">{message}</div>}
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Crear Retención</h5>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
               {/* Datos Generales */}
                <div className="card mb-3">
                    <div className="card-header">Datos Generales</div>
                    <div className="card-body row g-3">
                    <div className="col-md-4">
                        <label className="form-label">Fecha</label>
                        <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Tipo de Documento</label>
                        <select className="form-select" value={documentType} onChange={e => setDocumentType(e.target.value)}>
                        <option value="80">CUIT</option>
                        <option value="87" disabled>CDI</option>
                        <option value="91" disabled>CI EXTRANJERA</option>
                        <option value="94" disabled>PASAPORTE</option>
                        <option value="96" disabled>DNI</option>
                        <option value="99" disabled>OTRO</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">CUIT</label>
                        <input type="text" className="form-control" value={cuit} onChange={e => setCuit(e.target.value)} maxLength={11} />
                    </div>
                    </div>
                </div>

                {/* Detalle de Cliente */}
                <div className="card mb-3">
                    <div className="card-header">Detalle de Cliente</div>
                    <div className="card-body row g-3">
                    <div className="col-md-12">
                        <label className="form-label">Razón Social</label>
                        <input type="text" className="form-control" value={supplier} onChange={e => setSupplier(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Domicilio</label>
                        <input type="text" className="form-control" value={address} onChange={e => setAddress(e.target.value)} />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Número</label>
                        <input type="text" className="form-control" value={number} onChange={e => setNumber(e.target.value)} />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Alícuota (%)</label>
                        <input type="text" className="form-control" value={taxRate} onChange={e => setTaxRate(e.target.value)} maxLength={6} />
                    </div>
                    </div>
                </div>

                {/* Detalle de Operación */}
                <div className="card mb-3">
                    <div className="card-header">Detalle de Operación</div>
                    <div className="card-body row g-3">
                    <div className="col-md-4">
                        <label className="form-label">Tipo de Comprobante</label>
                        <select className="form-select" value={receiptType} onChange={e => setReceiptType(e.target.value)}>
                        <option value="99">OTROS COMPROBANTES</option>
                        <option value="01" disabled>FACTURA A</option>
                        <option value="06" disabled>FACTURA B</option>
                        <option value="11" disabled>FACTURA C</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Letra</label>
                        <select className="form-select" value={letter} onChange={e => setLetter(e.target.value)}>
                        <option value=" " selected> </option>
                        <option value="A" disabled>A</option>
                        <option value="B" disabled>B</option>
                        <option value="C" disabled>C</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Código Lugar de Emisión</label>
                        <input type="number" className="form-control" value={placeOfIssue} onChange={e => setPlaceOfIssue(e.target.value)} min={0} max={9999} />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Número de Comprobante</label>
                        <input type="number" className="form-control" value={receiptNumber} onChange={e => setReceiptNumber(e.target.value)} min={0} max={99999999} />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Monto</label>
                        <input type="number" step="any" className="form-control" value={amount} onChange={e => setAmount(e.target.value)} />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Base de Cálculo</label>
                        <input type="number" step="any" className="form-control" value={base} onChange={e => setBase(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Importe a Retener</label>
                        <input type="number" step="any" className="form-control" value={total} readOnly />
                    </div>
                    </div>
                </div>

                {/* Retenciones adicionales */}
                <div className="card mb-3">
                    <div className="card-header">Retenciones</div>
                    <div className="card-body row g-3">
                    <div className="col-md-6 form-check form-switch">
                        <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="switchIIBB"
                        checked={applyIIBB}
                        onChange={e => setApplyIIBB(e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="switchIIBB">
                        Aplica Retención IIBB
                        </label>
                    </div>

                    <div className="col-md-6 form-check form-switch">
                        <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="switchIncomeTax"
                        checked={applyIncomeTax}
                        onChange={e => setApplyIncomeTax(e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="switchIncomeTax">
                        Aplica Retención Ganancias
                        </label>
                    </div>
                    </div>
                </div>
            </form>
          </div>
          <div className="modal-footer justify-content-around mt-3">
            <button type="button" className="btn btn-outline-danger col-4" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-outline-success col-4" onClick={handleSubmit}>
              Generar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}