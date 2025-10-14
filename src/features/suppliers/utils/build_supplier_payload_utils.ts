import {
  SupplierType,
  SupplierPayload,
  SupplierAddressType,
} from '@features/suppliers/types';

export const buildSupplierPayload = (data: SupplierType): SupplierPayload => {
  const regimenCodes = data.regimens
    .filter((r) => r.code_regimen)
    .map((r) => String(r.code_regimen));

  const normalizedAddresses: SupplierAddressType[] = data.addresses.map(
    (addr) => ({
      address: {
        ...addr.address,
        id: addr.address?.id ?? 0,
        street: addr.address?.street ?? '',
        number: addr.address?.number ?? '',
        floor: addr.address?.floor ?? '',
        apartment: addr.address?.apartment ?? '',
        block: addr.address?.block ?? '',
        lot: addr.address?.lot ?? '',
        house: addr.address?.house ?? '',
        neighborhood: addr.address?.neighborhood ?? '',
        additional_reference: addr.address?.additional_reference ?? '',
        raw_address: addr.address?.raw_address ?? '',
        street_type: addr.address?.street_type?.id ?? '',
        town: addr.town ?? 0, 
      },
      address_type: addr.address_type.id ?? 0,
      is_primary: addr.is_primary ?? false,
    })
  );

  return {
    document_type: data.document_type.id,
    tax_condition: data.tax_condition.id,
    tax_payer: data.tax_payer.id,
    suspended_subjects: data.suspended_subjects.id,
    regimens: regimenCodes,
    document_number: data.document_number.trim(),
    name: data.name.trim(),
    addresses: normalizedAddresses,
    website: data.website?.trim() ?? null,
    phone: data.phone?.trim() ?? '',
    email: data.email?.trim() ?? '',
    contact_person: data.contact_person?.trim() ?? '',
    updated_date: new Date().toISOString(),
    is_active: data.is_active,
  };
};

