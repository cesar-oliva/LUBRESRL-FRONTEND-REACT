import { useEffect, useState } from "react";
import $ from "jquery";
import "datatables.net-bs5";
import "datatables.net-responsive-bs5";
import WithholdingRow from "@features/withholdings/components/withholding_row_component";
// import "@styles/withholding_table_style.css";
// import { WithholdingTypes } from "types/withholding_type";

interface Props {
  withholdings: WithholdingTypes[];
  onDelete: (number: string) => void;
}

export default function WithholdingTable({ withholdings, onDelete }: Props) {
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    if (withholdings.length > 0) setIsDataLoaded(true);
  }, [withholdings]);

  useEffect(() => {
    if (isDataLoaded) {
      const table = $("#datatable_Withholdings").DataTable({
        responsive: true,
        columnDefs: [
          { className: "centered", targets: "_all" },
          { orderable: false, targets: [0] },
          { responsivePriority: 1, targets: 0 },
          { responsivePriority: 2, targets: -1 },
        ],
        destroy: true,
        pageLength: 10,
        processing: true,
        autoWidth: false,
        order: [[0, "desc"]],
        language: {
          processing: "Procesando...",
          search: "Buscar:",
          lengthMenu: "Mostrar _MENU_ registros",
          info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
          infoEmpty: "Mostrando 0 a 0 de 0 registros",
          infoFiltered: "(filtrado de _MAX_ registros totales)",
          loadingRecords: "Cargando...",
          zeroRecords: "No se encontraron registros coincidentes",
          emptyTable: "No hay datos disponibles en la tabla",
          paginate: {
            first: "Primero",
            previous: "Anterior",
            next: "Siguiente",
            last: "Último",
          },
        },
      });

      const adjustTableLayout = () => {
        table.columns.adjust().responsive.recalc();
      };

      adjustTableLayout();
      $(window).on("resize", adjustTableLayout);

      return () => {
        $(window).off("resize", adjustTableLayout);
        table.destroy();
      };
    }
  }, [isDataLoaded, withholdings]);

  return (
    <>
      {!isDataLoaded ? (
        <div className="loader">
          <p>Cargando retenciones...</p>
        </div>
      ) : (
        <table
          id="datatable_Withholdings"
          className="table table-striped dt-responsive nowrap"
          style={{ width: "100%" }}
        >
          <thead>
            <tr>
              <th className="centered">#</th>
              <th className="centered">Fecha</th>
              <th className="centered">CUIT</th>
              <th className="centered">Empresa</th>
              <th className="centered">Tasa %</th>
              <th className="centered">No. Comp.</th>
              <th className="centered">Monto $</th>
              <th className="centered">Base $</th>
              <th className="centered">Total $</th>
              <th className="centered">Tipo</th>
              <th className="centered">Opciones</th>
            </tr>
          </thead>
          <tbody>
            {withholdings.map((item) => (
              <WithholdingRow key={item.number} item={item} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}