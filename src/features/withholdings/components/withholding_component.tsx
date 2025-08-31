import { useState, useEffect } from "react";
import IIBBCard from "@features/withholdings/components/iibb_card_component";
import IncomeTaxCard from "@features/withholdings/components/income_tax_card_component";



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

export default function Withholding() {
  const [date, setDate] = useState("");
  const [documentType, setDocumentType] = useState("80"); // CUIT por defecto
  const [cuit, setCuit] = useState("");
  const [supplier, setSupplierpplier] = useState("");
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [receiptType, setReceiptType] = useState("99");
  const [letter, setLetter] = useState(" ");
  const [placeOfIssue, setPlaceOfIssue] = useState("0001");
  const [receiptNumber, setReceiptNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [base, setBase] = useState("");
  const [total, setTotal] = useState("");

  const [iibb, setIibb] = useState<IIBB>({ jurisdiction: "", rate: "", amount: "" });
  const [incomeTax, setIncomeTax] = useState<IncomeTax>({ regime: "", minimum: "", amount: "" });

  const [applyIIBB, setApplyIIBB] = useState(false);
  const [applyIncomeTax, setApplyIncomeTax] = useState(false);

  // Calcular total retenido automáticamente (ejemplo simple)
  useEffect(() => {
    let iibbAmount = applyIIBB ? parseFloat(iibb.amount || "0") : 0;
    let incomeAmount = applyIncomeTax ? parseFloat(incomeTax.amount || "0") : 0;
    setTotal((iibbAmount + incomeAmount).toFixed(2));
  }, [iibb, incomeTax, applyIIBB, applyIncomeTax]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    console.log("Payload:", payload);
    // TODO: enviar al backend
  };

  useEffect(() => {
    // Inicializamos los switches según la condición del proveedor
    setApplyIIBB(supplier.tax_condition === "IIBB" || supplier.tax_condition === "AMBOS");
    setApplyIncomeTax(supplier.tax_condition === "INCOME" || supplier.tax_condition === "AMBOS");
  }, [supplier]);

  return (
    <form className="container mt-4" onSubmit={handleSubmit}>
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
              Aplicar Retención IIBB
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
              Aplicar Retención Ganancias
            </label>
          </div>
        </div>
      </div>

      <div className="row justify-content-around mt-3">
        <button type="button" className="btn btn-outline-danger col-4">Cancelar</button>
        <button type="submit" className="btn btn-outline-success col-4">Generar</button>
      </div>
    </form>
  );
}