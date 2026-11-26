import { useLocation } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getAnalytics } from "@/lib/api-client";
import {
  Activity,
  Database,
  LayoutDashboard,
  MessageSquare,
  ShieldAlert,
  Tags,
  Users,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "interacciones", label: "Interacciones", icon: MessageSquare },
  { id: "participantes", label: "Participantes", icon: Users },
  { id: "sentimiento", label: "Sentimiento", icon: Activity },
  { id: "riesgo", label: "Alertas de riesgo", icon: ShieldAlert },
  { id: "calidad", label: "Calidad de datos", icon: Database },
  { id: "temas", label: "Temas principales", icon: Tags },
] as const;

export function SideBanner() {
  const { isMobile, setOpenMobile, state } = useSidebar();
  const pathname = useLocation({ select: (location) => location.pathname });
  const activeId = pathname.split("/").filter(Boolean).at(-1) ?? "";
  const { data: analytics } = useQuery({ queryKey: ["analytics"], queryFn: getAnalytics, refetchInterval: 30_000 });

  return (
    <Sidebar side="left" collapsible="icon" variant="sidebar">
      <SidebarHeader className="h-14 border-b border-sidebar-border px-4 py-0">
        <div className="flex h-full items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 group-data-[collapsible=icon]:hidden">
            <span className="grid size-8 shrink-0 place-items-center rounded bg-sidebar-primary text-sidebar-primary-foreground">
              <Users aria-hidden="true" className="size-[18px]" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-semibold tracking-tight">Community 360</span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Dashboard
              </span>
            </span>
          </div>
          <SidebarTrigger
            aria-label={isMobile ? "Cerrar navegación" : state === "expanded" ? "Contraer navegación" : "Expandir navegación"}
            title={isMobile ? "Cerrar navegación" : state === "expanded" ? "Contraer navegación" : "Expandir navegación"}
            className="h-8 w-8 shrink-0 rounded border border-sidebar-border group-data-[collapsible=icon]:mx-auto"
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-5">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Navegación
          </SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            {navigationItems.map(({ id, label, icon: Icon }) => (
              <SidebarMenuItem key={id}>
                <SidebarMenuButton
                  asChild
                  size="lg"
                  isActive={activeId === id}
                  tooltip={label}
                  className="h-10 rounded-md px-3 font-normal text-sidebar-foreground/80 transition-colors data-[active=true]:bg-sidebar-primary data-[active=true]:font-semibold data-[active=true]:text-sidebar-primary-foreground group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center"
                  onClick={() => {
                    if (isMobile) setOpenMobile(false);
                  }}
                >
                  <a href={id === "dashboard" ? "/dashboard" : `/dashboard/${id}`} aria-label={label} aria-current={activeId === id ? "location" : undefined}>
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span className="truncate group-data-[collapsible=icon]:hidden">{label}</span>
                    {id === "riesgo" && (analytics?.riesgo_total ?? 0) > 0 && <span className="ml-auto inline-flex min-w-5 items-center justify-center rounded-full bg-destructive/15 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-destructive group-data-[collapsible=icon]:hidden">{analytics?.riesgo_total}</span>}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-5 py-4">
        <p className="truncate text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          Datos de la comunidad
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
