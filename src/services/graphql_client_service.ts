import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { getTenantFromHost } from '@hooks/use_tenant_hook';


export const createGraphQLClient = () => {
  const tenant = getTenantFromHost();

  const tenantDomain = import.meta.env.VITE_TENANT_DOMAIN;
  const apiPort = import.meta.env.VITE_API_PORT;

  const uri =
    tenant && import.meta.env.DEV
      ? `http://${tenant}.${tenantDomain}:${apiPort}/graphql`
      : import.meta.env.VITE_GRAPHQL_URL || "";

  const link = new HttpLink({
    uri,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("access_token") || ""}`,
    },
  });

  return new ApolloClient({
    link,
    cache: new InMemoryCache(),
  });
};
