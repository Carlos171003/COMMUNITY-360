import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Area, AreaChart } from "recharts";
import type { ReactNode } from "react";
import { AnimatedNumber, CHART_ANIMATION } from "./dashboard-animations";

export const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--chart-6)"];
const tip = { contentStyle: { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--foreground)" }, itemStyle: { color: "var(--foreground)" }, cursor: { fill: "var(--muted)" } };
const axis = { stroke: "var(--muted-foreground)", fontSize: 11, tickLine: false, axisLine: false };
type D = { nombre: string; valor: number }[];

export function Panel({ title, hint, children, className = "" }: { title: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <section data-dashboard-motion="card" className={`dashboard-surface-card rounded-lg border bg-card p-5 ${className}`}>
      <header className="mb-4 flex items-baseline justify-between gap-2">
        <h3 className="font-semibold tracking-tight">{title}</h3>
        {hint && <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{hint}</span>}
      </header>
      {children}
    </section>
  );
}

export function Kpi({ label, value, suffix = "", tone = "primary" }: { label: string; value: number | string; suffix?: string; tone?: "primary" | "accent" | "destructive" | "positive" }) {
  const c = { primary: "text-primary", accent: "text-accent", destructive: "text-destructive", positive: "text-positive" }[tone];
  return (
    <div data-dashboard-motion="card" className="dashboard-surface-card dashboard-metric-card rounded-lg border bg-card p-4">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`mt-1 font-display text-3xl font-semibold tabular-nums ${c}`}><AnimatedNumber value={value} suffix={suffix} /></p>
    </div>
  );
}

export function Bars({ data, horizontal, height = 260, colorForName }: { data: D; horizontal?: boolean; height?: number; colorForName?: (name: string, index: number) => string }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      {horizontal ? (
        <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
          <XAxis type="number" {...axis} /><YAxis type="category" dataKey="nombre" width={120} {...axis} />
          <Tooltip {...tip} /><Bar dataKey="valor" radius={[0, 4, 4, 0]} {...CHART_ANIMATION}>
            {data.map((item, i) => <Cell key={item.nombre} fill={colorForName?.(item.nombre, i) ?? COLORS[i % COLORS.length]} />)}</Bar>
        </BarChart>
      ) : (
        <BarChart data={data}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="nombre" {...axis} interval={0} angle={-25} textAnchor="end" height={60} /><YAxis {...axis} />
          <Tooltip {...tip} /><Bar dataKey="valor" radius={[4, 4, 0, 0]} {...CHART_ANIMATION}>
            {data.map((item, i) => <Cell key={item.nombre} fill={colorForName?.(item.nombre, i) ?? COLORS[i % COLORS.length]} />)}</Bar>
        </BarChart>
      )}
    </ResponsiveContainer>
  );
}

export function Donut({ data, height = 240, colors = COLORS }: { data: D; height?: number; colors?: string[] }) {
  const total = data.reduce((a, d) => a + d.valor, 0);
  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row">
      <div className="relative w-full sm:w-1/2" style={{ height }}>
        <ResponsiveContainer><PieChart>
          <Pie data={data} dataKey="valor" nameKey="nombre" innerRadius="58%" outerRadius="90%" paddingAngle={2} stroke="none" {...CHART_ANIMATION}>
            {data.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}</Pie>
          <Tooltip {...tip} />
        </PieChart></ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-2xl font-semibold tabular-nums"><AnimatedNumber value={total} /></span><span className="text-[10px] uppercase text-muted-foreground">total</span>
        </div>
      </div>
      <ul className="w-full space-y-1 text-sm sm:w-1/2">
        {data.map((d, i) => (
          <li key={d.nombre} className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: colors[i % colors.length] }} />{d.nombre}</span>
            <span className="font-mono text-muted-foreground">{total ? Math.round((d.valor / total) * 100) : 0}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AreaLine({ data }: { data: { mes: string; valor: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data}>
        <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.5} /><stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} /></linearGradient></defs>
        <CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="mes" {...axis} /><YAxis {...axis} />
        <Tooltip {...tip} /><Area dataKey="valor" stroke="var(--chart-2)" fill="url(#g1)" strokeWidth={2} {...CHART_ANIMATION} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
export function Heatmap({ data }: { data: number[][] }) {
  const max = Math.max(1, ...data.flat());
  return (
    <div className="overflow-x-auto">
      <div className="grid min-w-[420px] grid-cols-[40px_repeat(8,1fr)] gap-1 text-[10px]">
        <span />
        {Array.from({ length: 8 }, (_, h) => <span key={h} className="text-center font-mono text-muted-foreground">{String(h * 3).padStart(2, "0")}h</span>)}
        {data.map((row, d) => [
          <span key={`l${d}`} className="self-center text-muted-foreground">{DIAS[d]}</span>,
          ...row.map((v, h) => (
            <div key={`${d}-${h}`} title={`${DIAS[d]} ${h * 3}-${h * 3 + 3}h: ${v}`}
              className="flex aspect-[1.6] items-center justify-center rounded font-mono transition-colors"
              style={{ background: `color-mix(in oklab, var(--primary) ${Math.round((v / max) * 90)}%, var(--muted))`, color: v / max > 0.55 ? "var(--primary-foreground)" : "var(--muted-foreground)" }}>
              {v}
            </div>
          )),
        ])}
      </div>
    </div>
  );
}
