import React from "react";
import DataTable from "react-data-table-component";
import { Accordion, Button } from "react-bootstrap";

interface Retention {
  number: number;
  date: string;
  cuit: string;
  company: string;
  tax: number;
  number_receipt: string;
  amount: number;
  base_calculation: number;
  total_tax: number;
  status: boolean;
  type: "IIBB" | "INCOME";
}

interface Props {
  retentions: Retention[];
}

export default function WithholdingList({ retentions }: Props) {
  const columns = [
    { name: "#", selector: (row: Retention) => row.number, sortable: true },
    { name: "Fecha", selector: (row: Retention) => row.date, sortable: true },
    { name: "CUIT", selector: (row: Retention) => row.cuit },
    { name: "Empresa", selector: (row: Retention) => row.company },
    { name: "Tasa %", selector: (row: Retention) => row.tax },
    { name: "No. Comp.", selector: (row: Retention) => row.number_receipt },
    { name: "Monto $", selector: (row: Retention) => row.amount },
    { name: "Base $", selector: (row: Retention) => row.base_calculation },
    { name: "Total $", selector: (row: Retention) => row.total_tax },
    {
      name: "Opciones",
      cell: (row: Retention) => (
        <>
          <Button
            variant="outline-info"
            size="sm"
            className="me-1"
            disabled={!row.status}
            onClick={() => window.open(`/retention_pdf/${row.number}`, "_blank")}
          >
            PDF
          </Button>
          <Button
            variant="outline-warning"
            size="sm"
            className="me-1"
            disabled={!row.status}
            onClick={() => console.log("Abrir modal update", row.number)}
          >
            Editar
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            disabled={!row.status}
            onClick={() => console.log("Abrir modal delete", row.number)}
          >
            Eliminar
          </Button>
        </>
      ),
    },
  ];

  const groupByType = (type: "IIBB" | "INCOME") =>
    retentions.filter((r) => r.type === type);

  return (
    <Accordion defaultActiveKey="0" flush>
      {["IIBB", "INCOME"].map((type, idx) => (
        <Accordion.Item eventKey={idx.toString()} key={type}>
          <Accordion.Header>
            {type === "IIBB" ? "Retenciones IIBB" : "Retenciones Ganancias"}
          </Accordion.Header>
          <Accordion.Body>
            <DataTable
              columns={columns}
              data={groupByType(type as "IIBB" | "INCOME")}
              pagination
              responsive
              striped
              highlightOnHover
            />
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}