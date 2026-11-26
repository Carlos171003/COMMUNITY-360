import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { signOut } from "@/lib/neon-auth";
import { getAnalytics, getInteractions } from "@/lib/api-client";
import { SideBanner } from "@/components/sidebanner";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardAnimationStyles, useDashboardMotion } from "@/components/dash/dashboard-animations";
import { useRef } from "react";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard")({ component: DashboardLayout });

function DashboardLayout() {
  const mainRef = useRef<HTMLElement>(null);
  useDashboardMotion(mainRef);
  const navigate = useNavigate();
  useQuery({ queryKey: ["interactions"], queryFn: getInteractions, refetchInterval: 30_000 });
  useQuery({ queryKey: ["analytics"], queryFn: getAnalytics, refetchInterval: 30_000 });

  async function handleSignOut() {
    try { await signOut(); } finally { navigate({ to: "/auth" }); }
  }

  return (
    <SidebarProvider defaultOpen className="min-h-screen bg-background text-foreground">
      <DashboardAnimationStyles />
      <SideBanner />
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-border/80 bg-card px-5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger aria-label="Abrir navegación" className="h-8 w-8 rounded border border-border md:hidden" />
            <Link to="/dashboard" className="flex items-baseline gap-1 truncate font-semibold tracking-tight text-foreground"><span className="font-display text-lg">COMMUNITY</span><span className="font-display text-lg text-primary">360</span></Link>
          </div>
          <nav aria-label="Acciones de cuenta" className="flex shrink-0 items-center gap-5 text-sm font-medium text-muted-foreground">
            <Link to="/docs" className="transition-colors hover:text-primary">Guía API</Link>
            <button type="button" onClick={handleSignOut} className="transition-colors hover:text-destructive">Salir</button>
          </nav>
        </header>
        <main ref={mainRef} className="dashboard-main mx-auto w-full max-w-7xl min-w-0 px-5 py-8 sm:px-6 lg:px-8"><Outlet /></main>
      </SidebarInset>
    </SidebarProvider>
  );
}
