"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <Button
      onClick={handleSignOut}
      className="bg-[#2d5a43] text-[#fdfbf7] hover:bg-[#214432]" >
      Sair
    </Button>
  );
}