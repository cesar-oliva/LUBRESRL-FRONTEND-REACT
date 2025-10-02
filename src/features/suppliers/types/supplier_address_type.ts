import { AddressType } from 'types/common/address_type';
import { AddressOptionsType } from 'types/common/address_options_type';


export interface SupplierAddressType {  
    _uid?: string;        
    address: AddressType;
    address_options_detail: AddressOptionsType;
    is_primary: boolean;
}

