'use client';
import { ImageKitProvider } from "@imagekit/next";
import { SessionProvider } from "next-auth/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from 'react';

const urlEndPoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL!;

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <SessionProvider  refetchInterval={5 * 60}>
      <ImageKitProvider urlEndpoint={urlEndPoint}>
        <QueryClientProvider client={queryClient}>
        {children}
        </QueryClientProvider>
        </ImageKitProvider>
    </SessionProvider>
  );
}