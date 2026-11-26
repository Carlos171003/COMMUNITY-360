import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useState } from "react";
import { signUp } from "@/lib/neon-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Front‑end validations
    if (!fullName || !email || !password || !confirmPassword) {
      toast.error("Todos los campos son obligatorios");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Correo electrónico no es válido");
      return;
    }
    if (password.length < 8) {
      toast.error("La contraseña debe tener al menos 8 caracteres");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }
    setLoading(true);
    try {
      const result = await signUp(email, password, fullName);
      if (result.sessionCreated) {
        toast.success("Cuenta creada. Ya puedes consultar el panel.");
        navigate({ to: "/dashboard" });
      } else {
        toast.success("Cuenta creada. Revisa tu correo y después inicia sesión.");
        navigate({ to: "/auth" });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al crear la cuenta");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-6 rounded-xl border bg-card p-7 sm:p-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Community 360</p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">Crear cuenta</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Regístrate para acceder al panel de la comunidad.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="fullName">Nombre completo</Label>
          <Input id="fullName" type="text" required value={fullName} onChange={e => setFullName(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Correo</Label>
          <Input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Contraseña</Label>
          <Input id="password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
          <Input id="confirmPassword" type="password" autoComplete="new-password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creando…" : "Crear cuenta"}
        </Button>
        <div className="text-center text-sm">
          <Link to="/auth" className="underline hover:text-primary">¿Ya tienes una cuenta? Inicia sesión</Link>
        </div>
      </form>
    </main>
  );
}
