import React from "react";
import { WithholdingType } from "types/withholding_type";

interface SupplierDashboardProps {
  withholdings: WithholdingType[];
}

interface SupplierSummary {
  supplier: string;
  iibbTotal: number;
  incomeTotal: number;
  iibbCount: number;
  incomeCount: number;
}

const SupplierDashboard: React.FC<SupplierDashboardProps> = ({ withholdings }) => {
  // Agrupar retenciones por proveedor
  const supplierMap: Record<string, SupplierSummary> = {};

  withholdings.forEach(w => {
    if (!supplierMap[w.supplier]) {
      supplierMap[w.supplier] = {
        supplier: w.supplier,
        iibbTotal: 0,
        incomeTotal: 0,
        iibbCount: 0,
        incomeCount: 0,
      };
    }

    if (w.type === "IIBB") {
      supplierMap[w.supplier].iibbTotal += parseFloat(w.total);
      supplierMap[w.supplier].iibbCount += 1;
    } else if (w.type === "Ganancias") {
      supplierMap[w.supplier].incomeTotal += parseFloat(w.total);
      supplierMap[w.supplier].incomeCount += 1;
    }
  });

  const suppliers = Object.values(supplierMap);

  return (
    <div className="row">
      {suppliers.map(s => (
        <div className="col-md-4 mb-3" key={s.supplier}>
          <div className="card h-100">
            <div className="card-header">{s.supplier}</div>
            <div className="card-body">
              <p className="card-text">
                IIBB: {s.iibbCount} retenciones - Total: ${s.iibbTotal.toFixed(2)}
              </p>
              <p className="card-text">
                Ganancias: {s.incomeCount} retenciones - Total: ${s.incomeTotal.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SupplierDashboard;