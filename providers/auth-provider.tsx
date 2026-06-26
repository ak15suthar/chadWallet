"use client";

import dynamic from "next/dynamic";

const PrivyAuthProvider = dynamic(
  () =>
    import("@/providers/privy-provider").then((mod) => mod.PrivyAuthProvider),
  { ssr: false },
);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

  if (!appId) {
    return <>{children}</>;
  }

  return <PrivyAuthProvider>{children}</PrivyAuthProvider>;
}
