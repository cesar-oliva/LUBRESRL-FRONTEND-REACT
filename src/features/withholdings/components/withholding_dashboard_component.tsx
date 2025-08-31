import React from "react";
import { WithholdingType } from "types/withholding_type";

interface WithholdingDashboardProps {
  withholdings: WithholdingType[];
}

const WithholdingDashboard: React.FC<WithholdingDashboardProps> = ({ withholdings }) => {
  // Separar retenciones por tipo
  const iibbWithholdings = withholdings.filter(w => w.type === "IIBB");
  const incomeWithholdings = withholdings.filter(w => w.type === "Ganancias");

  // Calcular totales
  const totalIIBB = iibbWithholdings.reduce((acc, w) => acc + parseFloat(w.total), 0);
  const totalIncome = incomeWithholdings.reduce((acc, w) => acc + parseFloat(w.total), 0);

  return (
    <div className="row mb-4">
      {/* Retenciones IIBB */}
      <div className="col-md-6 mb-3">
        <div className="card text-white bg-primary h-100">
          <div className="card-header">Retenciones IIBB</div>
          <div className="card-body">
            <h5 className="card-title">Cantidad: {iibbWithholdings.length}</h5>
            <p className="card-text">Total Retenido: ${totalIIBB.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Retenciones Ganancias */}
      <div className="col-md-6 mb-3">
        <div className="card text-white bg-success h-100">
          <div className="card-header">Retenciones Ganancias</div>
          <div className="card-body">
            <h5 className="card-title">Cantidad: {incomeWithholdings.length}</h5>
            <p className="card-text">Total Retenido: ${totalIncome.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WithholdingDashboard;