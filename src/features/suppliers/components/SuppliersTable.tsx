import { useEffect } from "react";
import $ from "jquery";
import "datatables.net-bs5";
import "datatables.net-responsive-bs5";
import SupplierRow from "./SuppliersRow";
import SupplierType from "../types/supplier";
import "../../../styles/SuppliersTable.css";



interface Props {
  suppliers: SupplierType[];
  onDelete: (cuit: string) => void;
}

export default function SuppliersTable({ suppliers, onDelete }: Props) {
  useEffect(() => {
    if (suppliers.length > 0) {
      const table = $("#datatable_Suppliers").DataTable({
        columnDefs: [
          { className: "centered", targets: [0, 1, 2, 3, 4, 5, 6] },
          { orderable: false, targets: [0] },
          { searchable: true, targets: [0, 1] },
          { visible: true, targets: [6, 7] },
          { responsivePriority: 1, targets: 0 },
          { responsivePriority: 2, targets: -1 },
          { width: '20%', targets: 4 },
        ],
        responsive: true,
        destroy: true,
        pageLength: 10,
        processing: true,
        autoWidth: false,
        scrollY: '400px',
        scrollCollapse: true,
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
          <th style={{ textAlign: "left", width: "5%" }}>CUIT</th>
          <th style={{ textAlign: "left", width: "20%" }}>Nombre</th>
          <th style={{ textAlign: "left", width: "15%" }}>Calle</th>
          <th style={{ textAlign: "left", width: "5%" }}>No.</th>
          <th style={{ textAlign: "left", width: "15%" }}>Telefono</th>
          <th style={{ textAlign: "left", width: "15%" }}>Email</th>
          <th style={{ textAlign: "left", width: "10%" }}>Website</th>
          <th style={{ textAlign: "left", width: "10%" }}>Contacto</th>
          <th style={{ textAlign: "left", width: "10%" }}>Condición</th>
          <th style={{ textAlign: "left", width: "10%" }}>Actualizado</th>
          <th style={{ textAlign: "left", width: "10%" }}>Opciones</th>
        </tr>
      </thead>
      <tbody>
        {suppliers.map((supplier) => (
          <SupplierRow key={supplier.cuit} item={supplier} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  );
}