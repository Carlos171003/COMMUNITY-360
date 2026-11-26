import { createFileRoute } from "@tanstack/react-router";
import { ForgotPasswordForm } from "@neondatabase/auth/react/ui";
import { authClient } from "@/lib/neon-auth";

export const Route = createFileRoute("/forgot")({
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  // El componente ForgotPasswordForm usa internamente el authClient via context.
  // Se requiere proporcionar el cliente si no está en el contexto global.
  return <ForgotPasswordForm authClient={authClient} />;
}
