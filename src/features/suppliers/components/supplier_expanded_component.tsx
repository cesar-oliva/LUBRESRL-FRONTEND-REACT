// components/SuppliersExpandedComponent.tsx
import { SupplierType } from '@features/suppliers/types';
import SupplierDetailCard from '@features/suppliers/components/supplier_detail_card_component';
import SupplierWithholdings from '@features/suppliers/components/supplier_withholdings_card_component';
import SupplierWithholdingsCarousel from '@features/suppliers/components/supplier_withholdings_carousel_component';
import { SupplierAddressTable } from '@features/suppliers/components';
import '@styles/expanded_style.css';

interface ExpandedComponentProps {
  data: SupplierType;
}

export default function SuppliersExpandedComponent({ data }: ExpandedComponentProps) {
  return (
    <div className="card shadow-lg border-0 mb-4">
      <div className="card-body">
        <div className="d-flex align-items-start">
          <div className="flex-grow-1">
            <div className="row align-items-start">
              {/* Columna izquierda */}
              <div className="col-md-3 mb-3">
                <SupplierDetailCard data={data} />
              </div>

              {/* Columna media */}
              <div className="col-md-4">
                <SupplierWithholdingsCarousel withholdings={data.withholdings} />
              </div>
              {/* Columna derecha */}
              <div className="col-md-5">
                <div className="card expanded-card shadow-lg border-0 mb-4 pb-8">
                  <h5 className="card-header">Domicilios Registrados: {data.name}</h5>
                  <div className="card-body">
                    <SupplierAddressTable
                    addresses={data.addresses_details}
                    handleDeleteAddress={(idToDelete) => {
                      setAddresses((prev) =>
                        prev.filter((address) => address.id !== idToDelete)
                      );
                    }}
                    />
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
