import { useEffect } from "react";
import $ from "jquery";
import "datatables.net-bs5";
import "datatables.net-responsive-bs5";
import SupplierRow from "./SuppliersRow";

export interface Supplier {
  id: number;
  cuit: string;
  name: string;
  street: string;
  number: string;
  town: string;
  state: string;
  zip: string;
  tax: number;
  condition: string;
  date_updated: string;
}

interface Props {
  suppliers: Supplier[];
  onDelete: (cuit: string) => void;
}

export default function SuppliersTable({ suppliers, onDelete }: Props) {
  useEffect(() => {
    if (suppliers.length > 0) {
      const table = $("#datatable_Suppliers").DataTable({
        responsive: true,
        destroy: true,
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
          aria: {
            sortAscending: ": activar para ordenar la columna ascendente",
            sortDescending: ": activar para ordenar la columna descendente",
          } as any 
        },
      });

      return () => {
        table.destroy();
      };
    }
  }, [suppliers]);

  return (
    <table
      id="datatable_Suppliers"
      className="table table-striped nowrap"
      style={{ width: "100%" }}
    >
      <thead>
        <tr>
          <th>CUIT</th>
          <th>Nombre</th>
          <th>Calle</th>
          <th>No.</th>
          <th>Localidad</th>
          <th>Provincia</th>
          <th>Co.Po.</th>
          <th>Tasa %</th>
          <th>Condición</th>
          <th>Actualizado</th>
          <th>Opciones</th>
        </tr>
      </thead>
      <tbody>
        {suppliers.map((s) => (
          <SupplierRow key={s.cuit} item={s} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  );
}