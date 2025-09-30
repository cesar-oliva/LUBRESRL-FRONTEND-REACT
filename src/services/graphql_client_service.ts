import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import useTenant from "@hooks/use_tenant_hook";

export const createGraphQLClient = () => {
  const tenant = useTenant();
  const link = new HttpLink({
    uri: tenant ? `http://${tenant}.local:9000/graphql` : "",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("access_token") || ""}`,
    },
  });

  return new ApolloClient({
    link,
    cache: new InMemoryCache(),
  });
};
