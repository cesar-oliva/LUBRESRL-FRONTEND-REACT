import { useEffect, useState } from "react";
import $ from "jquery";
import "datatables.net-bs5";
import "datatables.net-responsive-bs5";  // Asegúrate de que la versión responsiva esté cargada
import SupplierRow from "@features/suppliers/components/supplier_row_components";
import "@styles/supplier_table_style.css";
import { SupplierTypes } from 'types/supplier_type';

interface Props {
  suppliers: SupplierTypes[];
  onDelete: (cuit: string) => void;
}

export default function SuppliersTable({ suppliers, onDelete }: Props) {
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    if (suppliers.length > 0) {
      setIsDataLoaded(true);
    }
  }, [suppliers]);

  useEffect(() => {
    if (isDataLoaded) {
      const table = $("#datatable_Suppliers").DataTable({
        responsive: true, // Activar la funcionalidad responsiva
        columnDefs: [
          { className: "centered", targets: "_all" },
          { orderable: false, targets: [0] },
          { searchable: true, targets: [0, 1] },
          { visible: true, targets: [6, 7] },
          { responsivePriority: 1, targets: 0 },
          { responsivePriority: 2, targets: -1 },
          { width: '20%', targets: 4 },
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

      // Método para ajustar la tabla cuando cambian los datos o se redimensiona la ventana
      const adjustTableLayout = () => {
        table.columns.adjust().responsive.recalc();
      };

      // Forzar ajuste cuando se recarga la tabla
      adjustTableLayout();

      // Ajustar la tabla cuando la ventana se redimensiona
      $(window).on('resize', adjustTableLayout);

      // Limpiar los event listeners y destruir la tabla cuando el componente se desmonte
      return () => {
        $(window).off('resize', adjustTableLayout);
        table.destroy();
      };
    }
  }, [isDataLoaded, suppliers]);

  return (
    <>
      {!isDataLoaded ? (
        <div className="loader">
          <p>Cargando proveedores...</p>
        </div>
      ) : (
        <table
          id="datatable_Suppliers"
          className="table table-striped dt-responsive nowrap"
          style={{ width: "100%" }}
        >
          <thead>
            <tr>
              <th className="centered">CUIT</th>
              <th className="centered">Condición Tributaria</th>
              <th className="centered">Nombre</th>
              <th className="centered">Calle</th>
              <th className="centered">No.</th>
              <th className="centered">Código Postal</th>
              <th className="centered">Provincia</th>
              <th className="centered">Localidad</th>
              <th className="centered">Contacto</th>   
              <th className="centered">Telefono</th>
              <th className="centered">Email</th>    
              <th className="centered">Website</th>
              <th className="centered">Actualizado</th>
              <th className="centered">Estado</th>
              <th className="centered">Opciones</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((supplier) => (
              <SupplierRow key={supplier.cuit} item={supplier} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

