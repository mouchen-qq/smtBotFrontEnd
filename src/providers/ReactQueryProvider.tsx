"use client";

import { QueryClientProvider, QueryClient, HydrationBoundary} from "@tanstack/react-query";
import { useState } from "react";

type HydrationProps = {
  dehydratedState?: unknown; // Use `unknown` instead of `any` for better type safety
  children: React.ReactNode;
};

const ReactQueryProvider: React.FC<HydrationProps> = ({ children, dehydratedState }) => {
  
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={dehydratedState}>
        {children}
      </HydrationBoundary>
    </QueryClientProvider>
  );
};

export default ReactQueryProvider;