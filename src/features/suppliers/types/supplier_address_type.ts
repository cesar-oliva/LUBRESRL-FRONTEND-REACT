import { AddressType } from '@features/common/types/address_type';
import { AddressOptionsType } from '@features/common/types/address_options_type';


export interface SupplierAddressType {  
    id?: string;        
    address: AddressType;
    address_type: AddressOptionsType;
    is_primary: boolean;

    // ✅ Agregar estos para el select de ubicación
    state?: number;
    code?: string;
    town?: number;
}

