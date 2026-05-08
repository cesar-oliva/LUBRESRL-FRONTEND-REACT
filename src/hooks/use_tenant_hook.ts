export const getTenantFromHost = () => {
  const hostname = window.location.hostname;
  const parts = hostname.split('.');

  return parts.length >= 3 ? parts[1] : null;
};