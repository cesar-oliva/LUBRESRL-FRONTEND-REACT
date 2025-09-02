import React from "react";
import { IncomeTax } from "../types";

interface IncomeTaxCardProps {
  incomeTax: IncomeTax;
  setIncomeTax: (val: IncomeTax) => void;
}

export default function IncomeTaxCard({ incomeTax, setIncomeTax }: IncomeTaxCardProps) {
  return (
    <div className="card mb-3 bg-light p-3">
      <div className="mb-3">
        <label className="form-label">Régimen</label>
        <input
          type="text"
          className="form-control"
          value={incomeTax.regime}
          onChange={(e) => setIncomeTax({ ...incomeTax, regime: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Mínimo no imponible</label>
        <input
          type="number"
          className="form-control"
          value={incomeTax.minimum}
          onChange={(e) => setIncomeTax({ ...incomeTax, minimum: e.target.value })}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Importe retenido</label>
        <input
          type="number"
          className="form-control"
          value={incomeTax.amount}
          onChange={(e) => setIncomeTax({ ...incomeTax, amount: e.target.value })}
        />
      </div>
    </div>
  );
}
