import { useEffect, useState, type CSSProperties, type RefObject, type SVGProps } from "react";

/** One source of truth for dashboard motion, counters, card polish, and chart entrance. */
const DASHBOARD_MOTION_CSS = `
/* Bars: staggered growth from the baseline (horizontal or vertical). */
@keyframes dashboard-bar-grow-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes dashboard-bar-grow-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
/* Monthly SVG chart: draw the data line from start to finish. */
@keyframes dashboard-chart-line-draw { to { stroke-dashoffset: 0; } }


.dashboard-surface-card {
  position: relative; isolation: isolate; overflow: visible;
  border-color: color-mix(in oklab, var(--border) 72%, transparent);
  background: linear-gradient(180deg, color-mix(in oklab, oklch(1 0 0) 3%, transparent), transparent 46%), var(--card);
  box-shadow: inset 0 1px 0 color-mix(in oklab, oklch(1 0 0) 7%, transparent), 0 2px 6px color-mix(in oklab, var(--foreground) 5%, transparent), 0 14px 30px color-mix(in oklab, var(--foreground) 8%, transparent);
  transition: transform 280ms cubic-bezier(.2,.8,.2,1), border-color 280ms ease, box-shadow 280ms cubic-bezier(.2,.8,.2,1), background-color 280ms ease;
}
.dashboard-surface-card::before, .dashboard-surface-card::after { position:absolute; inset:0; z-index:0; border-radius:inherit; content:""; pointer-events:none; }
.dashboard-surface-card::before { border-top:1px solid color-mix(in oklab, oklch(1 0 0) 12%, transparent); opacity:.75; }
.dashboard-surface-card::after { background:linear-gradient(180deg, color-mix(in oklab, oklch(1 0 0) 5%, transparent), transparent 48%); opacity:0; transition:opacity 280ms ease; }
.dashboard-surface-card > * { position:relative; z-index:1; }
.dashboard-surface-card:hover { transform:translateY(-3px) scale(1.006); border-color:color-mix(in oklab, var(--primary) 28%, var(--border)); box-shadow:inset 0 1px 0 color-mix(in oklab, oklch(1 0 0) 10%, transparent), 0 6px 12px color-mix(in oklab, var(--foreground) 7%, transparent), 0 22px 40px color-mix(in oklab, var(--foreground) 13%, transparent), 0 0 20px color-mix(in oklab, var(--primary) 7%, transparent); }
.dashboard-surface-card:hover::after { opacity:1; }
.dashboard-metric-card { min-height:112px; }
.dashboard-metric-card p:last-child { overflow-wrap:anywhere; }
.dashboard-card-icon { position:relative; overflow:hidden; border:1px solid color-mix(in oklab, var(--foreground) 7%, transparent); box-shadow:inset 0 1px 0 color-mix(in oklab, oklch(1 0 0) 18%, transparent), 0 2px 6px color-mix(in oklab, var(--foreground) 10%, transparent), 0 8px 18px color-mix(in oklab, var(--foreground) 13%, transparent); transition:transform 280ms cubic-bezier(.2,.8,.2,1), box-shadow 280ms ease; }
.dashboard-surface-card:hover .dashboard-card-icon { transform:translateY(-2px) scale(1.08); box-shadow:inset 0 1px 0 color-mix(in oklab, oklch(1 0 0) 22%, transparent), 0 6px 14px color-mix(in oklab, var(--primary) 18%, transparent), 0 14px 28px color-mix(in oklab, var(--primary) 16%, transparent); }
.dashboard-bar-grow-x { transform:scaleX(0); transform-origin:left center; animation:dashboard-bar-grow-x 900ms cubic-bezier(.22,1,.36,1) both; }
.dashboard-bar-grow-y { transform:scaleY(0); transform-origin:center bottom; animation:dashboard-bar-grow-y 900ms cubic-bezier(.22,1,.36,1) both; }
.dashboard-chart-line { stroke-dasharray:1200; stroke-dashoffset:1200; animation:dashboard-chart-line-draw 1000ms cubic-bezier(.22,1,.36,1) forwards; }
/* Tables: clear column headings and a soft row hover. Row entrances use WAAPI below. */
.dashboard-main table thead { background:color-mix(in oklab, var(--muted) 58%, var(--card)); }
.dashboard-main table thead th { height:2.75rem; color:var(--muted-foreground); font-size:.7rem; font-weight:650; letter-spacing:.055em; text-transform:uppercase; }
.dashboard-main table tbody tr { transition:background-color 200ms ease, color 200ms ease; }
.dashboard-main table tbody tr:hover { background:color-mix(in oklab, var(--primary) 5%, var(--card)); }
`;

export function DashboardAnimationStyles() {
  return <style data-dashboard-animation-styles="true">{DASHBOARD_MOTION_CSS}</style>;
}

type AnimatedNumberProps = { value: number | string; suffix?: string; className?: string; duration?: number };

function parseNumeric(value: number | string) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const normalized = value.trim();
  if (!/^-?\d+(?:\.\d+)?$/.test(normalized)) return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

/** Text numbers count from zero to the database value whenever that value changes. */
export function AnimatedNumber({ value, suffix = "", className = "", duration }: AnimatedNumberProps) {
  const target = parseNumeric(value);
  const [display, setDisplay] = useState(() => target == null ? String(value) : "00");

  useEffect(() => {
    if (target == null) { setDisplay(String(value)); return; }
    if (target === 0) { setDisplay(typeof value === "string" && value.includes(".") ? formatFinal(0, value) : "00"); return; }

    // Every new DB value visibly restarts at 00 instead of jumping from stale text.
    setDisplay("00");
    let frame = 0;
    const start = performance.now();
    const precision = typeof value === "string" && value.includes(".") ? value.split(".")[1]?.length ?? 0 : 0;
    const integerDigits = Math.max(2, String(Math.trunc(Math.abs(target))).length);
    const computedDuration = duration ?? Math.max(500, Math.min(2500, 5000 / Math.log2(Math.abs(target) + 1)));
    const tick = (now: number) => {
      const progress = Math.min((now - start) / computedDuration, 1);
      const current = target * progress;
      const integerPart = String(Math.trunc(current));
      const padded = integerPart.startsWith("-") ? `-${integerPart.slice(1).padStart(integerDigits, "0")}` : integerPart.padStart(integerDigits, "0");
      const fraction = precision ? Math.floor((Math.abs(current) % 1) * 10 ** precision).toString().padStart(precision, "0") : "";
      setDisplay(precision ? `${padded}.${fraction}` : padded);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setDisplay(formatFinal(target, value));
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, value, duration]);

  return <span className={className} aria-label={`${display}${suffix}`}>{display}{suffix}</span>;
}

function formatFinal(value: number, original: number | string) {
  const precision = typeof original === "string" && original.includes(".") ? original.split(".")[1]?.length ?? 0 : 0;
  return new Intl.NumberFormat("es-MX", { minimumFractionDigits: precision, maximumFractionDigits: precision }).format(value);
}

type AnimatedBarProps = {
  direction: "horizontal" | "vertical";
  percent: number;
  color: string;
  delay?: number;
  title?: string;
  className?: string;
};

/** Bar chart values grow from the baseline and stagger in sequence. */
export function AnimatedBar({ direction, percent, color, delay = 0, title, className = "" }: AnimatedBarProps) {
  const style: CSSProperties = {
    [direction === "horizontal" ? "width" : "height"]: `${Math.max(0, Math.min(100, percent))}%`,
    backgroundColor: color,
    animationDelay: `${delay}ms`,
  };
  return <div key={`${direction}:${percent}`} aria-hidden="true" title={title} className={`dashboard-bar-grow-${direction === "horizontal" ? "x" : "y"} ${className}`} style={style} />;
}

export function AnimatedPolyline(props: SVGProps<SVGPolylineElement>) {
  return <polyline {...props} className={`dashboard-chart-line ${props.className ?? ""}`} />;
}

type MotionKind = "text" | "card" | "header" | "row";
const KEYFRAMES: Record<MotionKind, Keyframe[]> = {
  text: [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "translateY(0)" }],
  card: [{ opacity: 0, transform: "translateY(24px) scale(.965)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
  header: [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }],
  row: [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
};
const MOTION: Record<MotionKind, { duration: number; easing: string }> = {
  text: { duration: 520, easing: "cubic-bezier(.22,1,.36,1)" },
  card: { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" },
  header: { duration: 360, easing: "cubic-bezier(.22,1,.36,1)" },
  row: { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" },
};

/** Reveals headings, copy, shared cards, table headers, and rows as they enter view. */
export function useDashboardMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined") return;

    const seen = new WeakSet<Element>();
    let observer: IntersectionObserver | null = null;
    const groupIndexes = new WeakMap<Element, number>();
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer?.unobserve(entry.target);
          const element = entry.target as HTMLElement;
          const kind = (element.dataset.dashboardMotion ?? "text") as MotionKind;
          const settings = MOTION[kind] ?? MOTION.text;
          const index = Number(element.dataset.dashboardMotionIndex ?? 0);
          const animation = element.animate(KEYFRAMES[kind] ?? KEYFRAMES.text, {
            ...settings, delay: Math.min(index * (kind === "row" ? 42 : 55), 260), fill: "both",
          });
          animation.onfinish = () => animation.cancel();
        }
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    }

    const scan = () => {
      const candidates: { element: HTMLElement; kind: MotionKind; group: Element }[] = [];
      root.querySelectorAll<HTMLElement>("h1, h2, h3, p").forEach((element) => {
        if (element.closest("table, [aria-hidden='true'], [role='alert']") || !element.textContent?.trim() || element.dataset.dashboardMotion === "card" || seen.has(element)) return;
        candidates.push({ element, kind: "text", group: element.closest("section") ?? root });
      });
      root.querySelectorAll<HTMLElement>("[data-dashboard-motion='card']").forEach((element) => {
        if (!seen.has(element)) candidates.push({ element, kind: "card", group: element.parentElement ?? root });
      });
      root.querySelectorAll<HTMLElement>("table thead").forEach((element) => {
        if (!seen.has(element)) candidates.push({ element, kind: "header", group: element.parentElement ?? root });
      });
      root.querySelectorAll<HTMLElement>("tbody tr").forEach((element) => {
        if (element.textContent?.trim() && !seen.has(element)) candidates.push({ element, kind: "row", group: element.parentElement ?? root });
      });

      for (const { element, kind, group } of candidates) {
        seen.add(element);
        const index = groupIndexes.get(group) ?? 0;
        groupIndexes.set(group, index + 1);
        element.dataset.dashboardMotion = kind;
        element.dataset.dashboardMotionIndex = String(index);
        observer?.observe(element);
        if (!observer) {
          const animation = element.animate(KEYFRAMES[kind], MOTION[kind]);
          animation.onfinish = () => animation.cancel();
        }
      }
    };

    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(root, { childList: true, subtree: true });
    return () => {
      observer?.disconnect();
      mutations.disconnect();
      root.querySelectorAll<HTMLElement>("[data-dashboard-motion]").forEach((element) => {
        if (element.dataset.dashboardMotion !== "card") {
          delete element.dataset.dashboardMotion;
          delete element.dataset.dashboardMotionIndex;
        }
      });
    };
  }, [rootRef]);
}

export const CHART_ANIMATION = {
  isAnimationActive: true,
  animationBegin: 0,
  animationDuration: 650,
  animationEasing: "ease-out" as const,
};
