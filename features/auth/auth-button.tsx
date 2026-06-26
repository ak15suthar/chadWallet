"use client";

import { usePrivy } from "@privy-io/react-auth";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatAddress } from "@/utils/format";

export function AuthButton() {
  const { ready, authenticated, user, login, logout } = usePrivy();

  if (!ready) {
    return (
      <Button variant="secondary" disabled>
        Loading...
      </Button>
    );
  }

  if (!authenticated || !user) {
    return (
      <Button onClick={login} variant="default">
        Sign In
      </Button>
    );
  }

  const solanaWallet = user.linkedAccounts.find(
    (account) => account.type === "wallet" && account.chainType === "solana",
  );

  const walletAddress =
    solanaWallet && "address" in solanaWallet
      ? solanaWallet.address
      : user.wallet?.address;

  const displayName =
    user.google?.name ??
    user.google?.email ??
    user.apple?.email ??
    (walletAddress ? formatAddress(walletAddress) : "User");

  return (
    <div className="flex items-center gap-3">
      <div className="hidden items-center gap-2 sm:flex">
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            {displayName.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="text-right">
          <p className="text-sm font-medium leading-none">{displayName}</p>
          {walletAddress && (
            <p className="mt-0.5 text-xs text-muted-foreground">
              {formatAddress(walletAddress, 6)}
            </p>
          )}
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={logout}
        aria-label="Logout"
      >
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  );
}
