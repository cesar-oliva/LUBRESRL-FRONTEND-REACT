
const getApiBaseUrl = (tenant: string) => {
  return `http://${tenant}.local:9000/api`;
};

export default getApiBaseUrl;