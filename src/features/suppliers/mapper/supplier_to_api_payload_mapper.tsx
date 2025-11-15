import { SupplierType, SupplierApiPayload } from '@features/suppliers/types';

export function supplierToApiPayload(supplier: SupplierType): SupplierApiPayload {
  return {
    document_type: supplier.document_type_choice.id,
    document_number: supplier.document_number,
    name: supplier.name,
    tax_condition: supplier.tax_condition_choice.id,
    tax_payer: supplier.tax_payer_choice.id,
    suspended_subjects: supplier.suspended_subjects_choice.id,
    regimens: supplier.regimens_details.map(r => String(r.code_regimen)),
    addresses: supplier.addresses_details.map(addr => ({
      address: {
        town: addr.address.town.id,
        street_type: String(addr.address.street_type),
        street: addr.address.street,
        number: addr.address.number,
        floor: addr.address.floor,
        apartment: addr.address.apartment,
        neighborhood: addr.address.neighborhood,
        block: addr.address.block,
        lot: addr.address.lot,
        house: addr.address.house,
        additional_reference: addr.address.additional_reference,
        raw_address: addr.address.raw_address,
      },
      address_type: String(addr.address_type),
      is_primary: addr.is_primary,
    })),
    contact_person: supplier.contact_person,
    phone: supplier.phone,
    email: supplier.email,
    website: supplier.website,
    is_active: supplier.is_active,
  };
}
