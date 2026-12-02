
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#5e3b24_0%,#3d2414_100%)] px-6 py-10">
      <div className="w-full max-w-3xl rounded-xl border border-[#dfd3bc] bg-[#f7f1e3] p-10 text-center shadow-lg sm:p-14">

        <h1 className="font-serif text-4xl font-bold text-[#3b2313] sm:text-5xl">
          Carvalho Books
        </h1>

        <p className="mt-5 text-lg text-[#806e5c]">
          Sistema de gerenciamento de biblioteca.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button nativeButton={false} render={<Link href="/login" />}
            className="bg-[#2d5a43] text-[#fdfbf7] hover:bg-[#214432]" >
            Entrar
          </Button>

          <Button nativeButton={false} variant="outline" render={<Link href="/cadastro" />}
            className="border-[#d5c7af] bg-[#fffdf9] text-[#5c3d14] hover:bg-[#ebe0c9]" >
            Cadastrar-se
          </Button>
        </div>

      </div>
    </main>
  );
}
