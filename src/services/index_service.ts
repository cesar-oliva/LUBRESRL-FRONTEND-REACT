
const getApiBaseUrl = (tenant: string) => {
  return `http://${tenant}.local:8080/api`;
};

export default getApiBaseUrl;