import { useState, useEffect } from "react";

export default function IncomeTaxCard({ onChange }: { onChange: (val: any) => void }) {
  const [regime, setRegime] = useState("");
  const [minimum, setMinimum] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    onChange({ regime, minimum, amount });
  }, [regime, minimum, amount]);

  return (
    <div className="card mb-3 bg-light p-3">
      <div className="mb-3">
        <label className="form-label">Régimen</label>
        <input
          type="text"
          className="form-control"
          value={regime}
          onChange={(e) => setRegime(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Mínimo no imponible</label>
        <input
          type="number"
          className="form-control"
          value={minimum}
          onChange={(e) => setMinimum(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Importe retenido</label>
        <input
          type="number"
          className="form-control"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
    </div>
  );
}