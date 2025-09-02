import { useState, useEffect } from "react";
import IIBBCard from "@features/withholdings/components/iibb_card_component";
import IncomeTaxCard from "@features/withholdings/components/income_tax_card_component";
import Accordion from "@features/withholdings/components/accordion";
import IIBBCard from "./iibb_card_component";
import IncomeTaxCard from "./income_tax_card_component";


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
     <Accordion
  title="Retención IIBB"
  className="accordion-iibb"
  action={
    <div className="form-check form-switch m-0">
      <input
        className="form-check-input"
        type="checkbox"
        checked={applyIIBB}
        onChange={e => setApplyIIBB(e.target.checked)}
        onClick={e => e.stopPropagation()} // 👈 evita que el click abra/cierre el acordeón
      />
    </div>
  }
>
  {applyIIBB && <IIBBCard iibb={iibb} setIibb={setIibb} />}
</Accordion>

<Accordion
  title="Retención Ganancias"
  className="accordion-income"
  action={
    <div className="form-check form-switch m-0">
      <input
        className="form-check-input"
        type="checkbox"
        checked={applyIncomeTax}
        onChange={e => setApplyIncomeTax(e.target.checked)}
        onClick={e => e.stopPropagation()}
      />
    </div>
  }
>
  {applyIncomeTax && <IncomeTaxCard incomeTax={incomeTax} setIncomeTax={setIncomeTax} />}
</Accordion>
    </form>
  );
}