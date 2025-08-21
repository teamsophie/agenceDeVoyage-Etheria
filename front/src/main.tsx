import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter} from 'react-router-dom'
import { ApolloClient, InMemoryCache, ApolloProvider , HttpLink } from '@apollo/client'

const client = new ApolloClient({
  link: new HttpLink({
    uri: import.meta.env.VITE_API_URL, // http://localhost:4000/graphql
  }),
  cache: new InMemoryCache(),
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
  <ApolloProvider client={client}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ApolloProvider>
  </React.StrictMode>
)
