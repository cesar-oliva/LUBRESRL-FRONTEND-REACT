import React from "react";
import { GrossIncomeTaxWithholdingType } from "types/gross_income_tax_withholding_type"; // define los tipos en un archivo types.ts

interface IIBBCardProps {
  iibb: GrossIncomeTaxWithholdingType;
  setIibb: (val: GrossIncomeTaxWithholdingType) => void;
}

export default function IIBBCard({ iibb, setIibb }: IIBBCardProps) {
  return (
    <div className="card mb-3 bg-light p-3">
      <div className="mb-3">
        <label className="form-label">Jurisdicción</label>
        <input
          type="text"
          className="form-control"
          value={iibb.jurisdiction}
          onChange={(e) => setIibb({ ...iibb, jurisdiction: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Alícuota (%)</label>
        <input
          type="number"
          className="form-control"
          value={iibb.rate}
          onChange={(e) => setIibb({ ...iibb, rate: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Importe retenido</label>
        <input
          type="number"
          className="form-control"
          value={iibb.amount}
          onChange={(e) => setIibb({ ...iibb, amount: e.target.value })}
        />
      </div>
    </div>
  );
}