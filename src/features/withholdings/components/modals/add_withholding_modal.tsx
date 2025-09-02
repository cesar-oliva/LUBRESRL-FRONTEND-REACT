import React, { useState, useEffect } from "react";
import IIBBCard from "@features/withholdings/components/iibb_card_component";
import IncomeTaxCard from "@features/withholdings/components/income_tax_card_component";
import Accordion from "@features/withholdings/components/accordion";
import { GrossIncomeTaxWithholdingType } from "types/gross_income_tax_withholding_type";
import { IncomeTaxWithholdingType } from "types/income_tax_withholding_type";

interface WithholdingModalProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  onSuccess: (message: string) => void;
  initialData?: any;
}

export default function AddWithholdingModal({
  onSubmit,
  onCancel,
  onSuccess,
  initialData,
}: WithholdingModalProps) {
  const [iibb, setIibb] = useState<GrossIncomeTaxWithholdingType>(initialData?.iibb || { jurisdiction: "", rate: "", amount: "" });
  const [incomeTax, setIncomeTax] = useState<IncomeTaxWithholdingType>(initialData?.incomeTax || { regime: "", minimum: "", amount: "" });
  const [applyIIBB, setApplyIIBB] = useState(initialData?.applyIIBB || false);
  const [applyIncomeTax, setApplyIncomeTax] = useState(initialData?.applyIncomeTax || false);
  const [total, setTotal] = useState("0");
  const [message, setMessage] = useState<string | null>(null);

  // useEffect(() => {
  //   // const iibbAmount = applyIIBB ? parseFloat(GrossIncomeTaxWithholdingType.amount || "0") : 0;
  //   // const incomeAmount = applyIncomeTax ? parseFloat(IncomeTaxWithholdingType.amount || "0") : 0;
  //   setTotal((iibbAmount + incomeAmount).toFixed(2));
  // }, [iibb, incomeTax, applyIIBB, applyIncomeTax]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    try {
      const payload = {
        iibb: applyIIBB ? iibb : null,
        incomeTax: applyIncomeTax ? incomeTax : null,
        total,
      };
      await onSubmit(payload);
      onSuccess("Retención creada con éxito");
      setIibb({ jurisdiction: "", rate: "", amount: "" });
      setIncomeTax({ regime: "", minimum: "", amount: "" });
      setApplyIIBB(false);
      setApplyIncomeTax(false);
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
              <Accordion
                title="Retención IIBB"
                className="accordion-iibb"
                action={
                  <div className="form-check form-switch m-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={applyIIBB}
                      onChange={(e) => setApplyIIBB(e.target.checked)}
                      onClick={(e) => e.stopPropagation()}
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
                      onChange={(e) => setApplyIncomeTax(e.target.checked)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                }
              >
                {applyIncomeTax && <IncomeTaxCard incomeTax={incomeTax} setIncomeTax={setIncomeTax} />}
              </Accordion>

              <div className="mt-3">
                <strong>Total retenido: </strong>${total}
              </div>

              <div className="modal-footer justify-content-around mt-3">
                <button type="button" className="btn btn-outline-danger col-4" onClick={onCancel}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-outline-success col-4">
                  Generar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}