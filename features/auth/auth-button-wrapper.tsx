"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const PrivyAuthButton = dynamic(
  () =>
    import("@/features/auth/auth-button").then((mod) => mod.AuthButton),
  {
    ssr: false,
    loading: () => (
      <Button variant="secondary" disabled>
        Loading...
      </Button>
    ),
  },
);

export function AuthButtonWrapper() {
  const hasPrivy = Boolean(process.env.NEXT_PUBLIC_PRIVY_APP_ID);

  if (!hasPrivy) {
    return (
      <Button
        variant="default"
        onClick={() =>
          toast({
            title: "Authentication",
            description: "Configure NEXT_PUBLIC_PRIVY_APP_ID to enable sign in.",
          })
        }
      >
        Sign In
      </Button>
    );
  }

  return <PrivyAuthButton />;
}
