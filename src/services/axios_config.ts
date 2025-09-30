export const getDefaultAxiosConfig = (tenant?: string) => ({
  baseURL: tenant ? `http://${tenant}.local:9000/api` : "",
  headers: {
    "Content-Type": "application/json",
    ...(localStorage.getItem("access_token") && {
      Authorization: `Bearer ${localStorage.getItem("access_token")}`,
    }),
  },
});
