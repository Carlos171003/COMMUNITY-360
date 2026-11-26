import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { signIn } from "@/lib/neon-auth";
import { Button } from "@/components/ui/button";
// Input component removed; using native <input> elements
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Iniciar sesión · Community 360" },
      { name: "description", content: "Acceso exclusivo para administradores autorizados de la comunidad." },
      { property: "og:title", content: "Iniciar sesión · Community 360" },
      { property: "og:description", content: "Acceso exclusivo para administradores autorizados." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await signIn(email, password);
      navigate({ to: "/dashboard" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No fue posible iniciar sesión");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-6 rounded-xl border bg-card p-7 sm:p-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Community 360</p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">Acceso al panel</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Ingresa con las credenciales autorizadas para consultar la comunidad.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Correo</Label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm" />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>{loading ? "Verificando…" : "Iniciar sesión"}</Button>
        <div className="flex justify-between text-sm mt-4">
          <Link to="/register" className="underline hover:text-primary">¿No tienes una cuenta? Crear cuenta</Link>
          <Link to="/forgot" className="underline hover:text-primary">¿Olvidaste tu contraseña?</Link>
        </div>
      </form>
    </main>
  );
}
