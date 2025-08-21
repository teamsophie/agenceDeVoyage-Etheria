// src/apollo.ts
import { ApolloClient, InMemoryCache, HttpLink, from } from "@apollo/client";
import { onError } from "@apollo/client/link/error";

const errorLink = onError(({ networkError }) => {
  if (networkError) console.error("[NetworkError]", networkError);
});

export const client = new ApolloClient({
  link: from([
    errorLink,
    new HttpLink({
      uri: import.meta.env.VITE_GRAPHQL_ENDPOINT || "http://localhost:5173/graphql",
      // fetchOptions: { mode: "cors" }, // optionnel
    }),
  ]),
  cache: new InMemoryCache(),
});
