import { AddressType } from 'types/common/address_type';
import { AddressOptionsType } from 'types/common/address_options_type';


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

