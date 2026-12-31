"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: true,
            refetchOnMount: 'always',
            refetchOnReconnect: true,
            staleTime: 0, // Always revalidate in background so multi-user updates sync immediately
            gcTime: 10 * 60 * 1000, // Keep in memory cache for 10 minutes for instant UI render
            retry: 1, // Avoid long waits on retries
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
