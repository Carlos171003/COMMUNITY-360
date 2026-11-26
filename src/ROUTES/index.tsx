import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Community 360 · Análisis de la comunidad en tiempo real" },
      { name: "description", content: "Integración, depuración y análisis en la nube de la participación de la comunidad." },
      { property: "og:title", content: "Community 360" },
      { property: "og:description", content: "Dashboard analítico en tiempo real de la comunidad." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative flex min-h-screen flex-col justify-between px-6 py-8 md:px-16">
      <header className="text-sm font-semibold tracking-tight text-foreground">
        COMMUNITY <span className="text-primary">360</span>
      </header>
      <section className="max-w-4xl">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary">Bases de datos en la nube · Unidad III</p>
        <h1 className="text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
          Una lectura clara de la <span className="text-primary">comunidad.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Datos depurados, consultas históricas y señales de actividad para decidir dónde poner atención.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg"><Link to="/dashboard">Entrar al dashboard</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/docs">Ver documentación de la API</Link></Button>
        </div>
      </section>
      <footer className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
        <span>Actividad multicanal</span><span>Privacidad por consentimiento</span><span>Datos desde Neon</span>
      </footer>
    </main>
  );
}
