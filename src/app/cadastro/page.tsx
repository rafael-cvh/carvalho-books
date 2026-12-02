"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CadastroPage() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setError(error.message || "Não foi possível realizar o cadastro.");
        return;
      }

      router.push("/login");
    } catch {
      setError("Ocorreu um erro ao realizar o cadastro.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#5e3b24_0%,#3d2414_100%)] px-6 py-10">
      <div className="w-full max-w-md space-y-6 rounded-xl border border-[#dfd3bc] bg-[#f7f1e3] p-8 shadow-lg">
        <div className="space-y-2 text-center">
          <h1 className="font-serif text-3xl font-bold text-[#3b2313]">
            Carvalho Books
          </h1>
          <p className="text-[#806e5c]">
            Crie sua conta para gerenciar sua biblioteca.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[#2c1a0e]">
              Nome
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Digite seu nome"
              required
              className="border-[#d5c7af] bg-[#fffdf9] text-[#2c1a0e]"/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#2c1a0e]">
              E-mail
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Digite seu email"
              required
              className="border-[#d5c7af] bg-[#fffdf9] text-[#2c1a0e]"/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#2c1a0e]">
              Senha
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Digite sua senha"
              required
              minLength={8}
              className="border-[#d5c7af] bg-[#fffdf9] text-[#2c1a0e]"/>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-[#2c1a0e]">
              Confirmar senha
            </Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Confirme sua senha"
              required
              className="border-[#d5c7af] bg-[#fffdf9] text-[#2c1a0e]" />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <Button className="w-full bg-[#2d5a43] text-[#fdfbf7] hover:bg-[#214432]" type="submit" disabled={loading}>
            {loading ? "Cadastrando..." : "Cadastrar"}
          </Button>
        </form>

        <p className="text-center text-sm text-[#806e5c]">
          Já tem uma conta?{" "}
          <Link href="/login" className="font-medium text-[#2d5a43] hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </main>
  );
}
