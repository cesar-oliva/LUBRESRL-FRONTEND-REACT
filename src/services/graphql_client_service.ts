import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

export const createGraphQLClient = () => {
  const apiUrl = import.meta.env.VITE_API_URL?.trim();

  if (!apiUrl) {
    throw new Error('VITE_API_URL no está configurada.');
  }

  const uri = `${apiUrl.replace(/\/api\/?$/, '')}/graphql`;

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
