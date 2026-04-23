const useTenant = () => {
  const hostname = window.location.hostname;
  const parts = hostname.split('.');

  if (parts.length >= 3) {
    // sarha.lubresrl.local → lubresrl
    return parts[1];
  }

  return null;
};

export default useTenant;