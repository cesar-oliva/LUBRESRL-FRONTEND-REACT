import { useState, useEffect } from "react";

export default function IIBBCard({ onChange }: { onChange: (val: any) => void }) {
  const [jurisdiction, setJurisdiction] = useState("");
  const [rate, setRate] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    onChange({ jurisdiction, rate, amount });
  }, [jurisdiction, rate, amount]);

  return (
    <div className="card mb-3 bg-light p-3">
      <div className="mb-3">
        <label className="form-label">Jurisdicción</label>
        <input
          type="text"
          className="form-control"
          value={jurisdiction}
          onChange={(e) => setJurisdiction(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Alícuota (%)</label>
        <input
          type="number"
          className="form-control"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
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