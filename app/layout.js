"use client"

import "./globals.css";
import { Provider } from "react-redux";
import { store } from "@/appStore/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/**
 * Defines the root layout component that wraps the entire application, providing global providers.
 * Parameters: { children } (The content of the page or nested layout).
 * This component sets up the Redux store and React Query client, making global state management and server state synchronization available to all child components.
 */
export default function RootLayout({ children }) {

  const query = new QueryClient()

  return (
    <html lang="en">
      <body className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-4 gap-8 p-4">
        <Provider store={store}>
          <QueryClientProvider client={query}>
        {children}
        </QueryClientProvider>
        </Provider>
      </body>
    </html>
  );
}
