export const buildRawAddress = (address: any): string => {
  if (!address) return '';
  const rawParts = [
    address.street_type?.name,
    address.street,
    address.number ? `Nº ${address.number}` : '',
    address.floor ? `Piso ${address.floor}` : '',
    address.apartment ? `Dpto ${address.apartment}` : '',
    address.neighborhood ? `Barrio ${address.neighborhood}` : '',
    address.block ? `Block ${address.block}` : '',
    address.lot ? `Lote ${address.lot}` : '',
    address.house ? `Casa ${address.house}` : '',
    address.additional_reference ? `Ref: ${address.additional_reference}` : '',
  ];
  return rawParts.filter(Boolean).join(' ').trim();
};
