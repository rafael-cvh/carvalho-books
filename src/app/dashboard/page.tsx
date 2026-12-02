import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#5e3b24_0%,#3d2414_100%)] px-6 py-10">
      <div className="w-full max-w-2xl space-y-4 rounded-xl border border-[#dfd3bc] bg-[#f7f1e3] p-8 shadow-lg">
        <h1 className="font-serif text-3xl font-bold text-[#3b2313]">
          Carvalho Books
        </h1>

        <p className="text-[#2c1a0e]">
          Bem-vindo, {session.user.name}!
        </p>

        <p className="text-[#806e5c]">
          Você está na área administrativa da sua biblioteca.
        </p>

        <SignOutButton />
      </div>
    </main>
  );
}