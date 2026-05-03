import {
  ArrowRight,
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  Home,
  PackageCheck,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const automations = [
  {
    id: "it",
    industry: "IT Services",
    title: "Client Onboarding & Compliance",
    icon: ClipboardCheck,
    accent: "#2563EB",
    secondary: "#14B8A6",
    roi: "320-420%",
    roiMax: 420,
    fee: "₹13,500/mo",
    buildFee: "₹70k-95k",
    toolCost: "₹7,000/mo",
    saved: "60-70%",
    savedLabel: "onboarding time reduction",
    primaryMetric: "86%",
    primaryLabel: "workflow completion",
    outcome: "Reduces onboarding time by 60-70%",
    does: [
      "Collects client documents and form inputs",
      "Tracks NDA status and follow-ups",
      "Verifies compliance checklist completion",
      "Provisions access through Azure AD or Okta",
    ],
    chart: [
      { label: "Docs", value: 92 },
      { label: "Security", value: 84 },
      { label: "Access", value: 78 },
    ],
  },
  {
    id: "commerce",
    industry: "E-Commerce",
    title: "Dynamic Pricing & Inventory Sync",
    icon: PackageCheck,
    accent: "#0284C7",
    secondary: "#22C55E",
    roi: "350-450%",
    roiMax: 450,
    fee: "₹16,500/mo",
    buildFee: "₹75k-100k",
    toolCost: "₹8,500/mo",
    saved: "5-15%",
    savedLabel: "margin improvement",
    primaryMetric: "11.8%",
    primaryLabel: "sample margin lift",
    outcome: "Improves margins by 5-15% through dynamic pricing",
    does: [
      "Monitors competitor prices",
      "Tracks inventory across sales channels",
      "Adjusts price rules automatically",
      "Syncs stock across marketplaces and owned store",
    ],
    chart: [
      { label: "Amazon", value: 88 },
      { label: "Flipkart", value: 81 },
      { label: "Shopify", value: 96 },
    ],
  },
  {
    id: "manufacturing",
    industry: "Manufacturing",
    title: "Maintenance Scheduling & Predictive Alerts",
    icon: Wrench,
    accent: "#EA580C",
    secondary: "#0891B2",
    roi: "350-450%",
    roiMax: 450,
    fee: "₹17,500/mo",
    buildFee: "₹95k-130k",
    toolCost: "₹10,500/mo",
    saved: "15-30%",
    savedLabel: "equipment lifespan increase",
    primaryMetric: "42%",
    primaryLabel: "downtime risk reduction",
    outcome: "Prevents unplanned downtime and increases equipment lifespan by 15-30%",
    does: [
      "Tracks equipment health metrics",
      "Predicts maintenance needs before failure",
      "Schedules maintenance windows",
      "Notifies technicians and stores compliance records",
    ],
    chart: [
      { label: "Line A", value: 74 },
      { label: "Line B", value: 91 },
      { label: "Line C", value: 67 },
    ],
  },
  {
    id: "healthcare",
    industry: "Healthcare",
    title: "Insurance Claims & Billing",
    icon: Stethoscope,
    accent: "#0F766E",
    secondary: "#2563EB",
    roi: "320-420%",
    roiMax: 420,
    fee: "₹17,500/mo",
    buildFee: "₹85k-115k",
    toolCost: "₹10,500/mo",
    saved: "70%",
    savedLabel: "claim processing time reduction",
    primaryMetric: "10-15%",
    primaryLabel: "approval rate increase",
    outcome: "Reduces claim processing time by 70% and increases approval rate by 10-15%",
    does: [
      "Generates insurance claims from patient data",
      "Submits claims to insurance companies",
      "Tracks approval and rejection status",
      "Generates patient bills automatically",
    ],
    chart: [
      { label: "Submitted", value: 86 },
      { label: "Approved", value: 72 },
      { label: "Paid", value: 64 },
    ],
  },
  {
    id: "realestate",
    industry: "Real Estate",
    title: "Lead Management & Property Inquiry",
    icon: Home,
    accent: "#7C3AED",
    secondary: "#059669",
    roi: "300-400%",
    roiMax: 400,
    fee: "₹13,500/mo",
    buildFee: "₹55k-75k",
    toolCost: "₹7,000/mo",
    saved: "15-25%",
    savedLabel: "conversion increase",
    primaryMetric: "Minutes",
    primaryLabel: "lead response time",
    outcome: "Improves lead response from hours to minutes and increases conversion by 15-25%",
    does: [
      "Captures property inquiries from portals and inbound forms",
      "Qualifies leads using AI scoring",
      "Assigns leads to agents",
      "Sends property details and schedules viewings",
    ],
    chart: [
      { label: "Portals", value: 84 },
      { label: "WhatsApp", value: 93 },
      { label: "Calls", value: 71 },
    ],
  },
];

const totals = {
  bestRoi: "450%",
  avgFee: "₹15.6k/mo",
  topTimeReduction: "70%",
  segments: "5",
};

const automationById = new Map(automations.map((item) => [item.id, item]));

function readRoute() {
  const id = window.location.hash.replace(/^#\/?/, "");
  return automationById.has(id) ? id : automations[0].id;
}

function App() {
  const [activeId, setActiveId] = useState(readRoute);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveId(readRoute());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const active = automationById.get(activeId) ?? automations[0];

  return (
    <div className="app-shell min-h-screen text-slate-950">
      <Header active={active} />
      <main>
        <IndustryPage active={active} />
      </main>
    </div>
  );
}

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -12% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ "--delay": `${delay}ms` }}>
      {children}
    </div>
  );
}

function Header({ active }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/55 px-4 py-3 shadow-glass backdrop-blur-2xl">
        <a href={`#/${active.id}`} className="group flex items-center gap-3 rounded-full focus-ring">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white shadow-lg shadow-slate-900/20">
            <Zap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">AvlokAI</span>
        </a>
        <div className="hidden items-center gap-2 md:flex">
          {automations.map((item) => (
            <a
              key={item.id}
              href={`#/${item.id}`}
              className={`nav-link focus-ring ${active.id === item.id ? "is-active" : ""}`}
              style={{ "--accent": item.accent }}
            >
              {item.industry}
            </a>
          ))}
        </div>
        <span className="glass-cta hidden sm:inline-flex">{active.industry}</span>
      </nav>
    </header>
  );
}

function IndustryPage({ active }) {
  const index = automations.findIndex((item) => item.id === active.id);
  const previous = automations[(index - 1 + automations.length) % automations.length];
  const next = automations[(index + 1) % automations.length];

  return (
    <>
      <Hero active={active} />
      <IndustryMetrics active={active} />
      <IndustryScope active={active} />
      <RoiComparison active={active} />
      <Pagination previous={previous} next={next} />
    </>
  );
}

function Hero({ active }) {
  const Icon = active.icon;

  return (
    <section id="top" className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
      <Reveal>
        <div>
          <div className="eyebrow">
            <Icon className="h-4 w-4" aria-hidden="true" />
            {active.industry}
          </div>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            {active.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            {active.blurb}
          </p>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric label="ROI" value={active.roi} />
            <Metric label={active.savedLabel} value={active.saved} />
            <Metric label="Monthly fee" value={active.fee} />
            <Metric label="Build fee" value={active.buildFee} />
          </div>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="hero-console" style={{ "--accent": active.accent, "--secondary": active.secondary }}>
          <div className="console-top">
            <div>
              <p className="text-sm font-bold text-slate-500">{active.industry}</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold">{active.title}</h2>
            </div>
            <Gauge className="h-6 w-6" style={{ color: active.accent }} aria-hidden="true" />
          </div>
          <GraphPanel item={active} />
          <div className="mt-5 grid grid-cols-5 gap-2">
            {automations.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  className={`demo-dot focus-ring ${active.id === item.id ? "is-active" : ""}`}
                  style={{ "--accent": item.accent }}
                  href={`#/${item.id}`}
                  aria-label={`Show ${item.industry}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function IndustryMetrics({ active }) {
  const kpis = [
    { icon: TrendingUp, label: "Expected client ROI", value: active.roi, note: active.outcome },
    { icon: ShieldCheck, label: active.savedLabel, value: active.saved, note: "Primary quantified improvement" },
    { icon: BarChart3, label: "Monthly subscription", value: active.fee, note: `Tool cost: ${active.toolCost}` },
    { icon: Gauge, label: active.primaryLabel, value: active.primaryMetric, note: "Sample operating metric" },
  ];

  return (
    <section id="metrics" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
      <div className="grid gap-4 md:grid-cols-4">
        {kpis.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.label} delay={index * 80}>
              <div className="proof-card">
                <Icon className="h-5 w-5 text-sky-700" aria-hidden="true" />
                <p className="mt-4 text-sm font-bold text-slate-500">{item.label}</p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-tight">{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.note}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function IndustryScope({ active }) {
  return (
    <section id="automations" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
      <Reveal>
        <div className="section-card" style={{ "--accent": active.accent, "--secondary": active.secondary }}>
          <div className="mb-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
            <div className="eyebrow">
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                Automation scope
            </div>
              <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">What this automation does.</h2>
          </div>
            <p className="text-base leading-7 text-slate-600">
              {active.outcome}
          </p>
        </div>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="grid grid-cols-2 gap-3">
                <Metric label="ROI" value={active.roi} />
                <Metric label={active.savedLabel} value={active.saved} />
                <Metric label="Build fee" value={active.buildFee} />
                <Metric label="Tool cost" value={active.toolCost} />
              </div>
              <ul className="mt-5 grid gap-3">
                {active.does.map((task) => (
                  <li key={task} className="check-pill">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
              <GraphPanel item={active} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function GraphPanel({ item, compact = false }) {
  return (
    <div className={`graph-panel ${compact ? "is-compact" : ""}`} style={{ "--accent": item.accent, "--secondary": item.secondary }}>
      <div className="grid grid-cols-2 gap-3">
        <Metric label="ROI range" value={item.roi} />
        <Metric label={item.primaryLabel} value={item.primaryMetric} />
      </div>
      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-extrabold text-slate-700">Operational graph</p>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">0-100</p>
        </div>
        <div className="space-y-4">
          {item.chart.map((bar, index) => (
            <div key={bar.label} className="bar-row">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-bold text-slate-700">{bar.label}</span>
                <span className="font-extrabold text-slate-950">{bar.value}%</span>
              </div>
              <div className="bar-track">
                <span className="bar-fill" style={{ "--value": `${bar.value}%`, "--bar-delay": `${index * 110}ms` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 items-end gap-3">
        {item.chart.map((bar, index) => (
          <div key={bar.label} className="column-wrap">
            <span className="column-bar" style={{ "--height": `${bar.value}%`, "--bar-delay": `${index * 110}ms` }} />
            <span className="mt-2 text-center text-xs font-bold text-slate-500">{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoiComparison({ active }) {
  return (
    <section id="roi" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
      <Reveal>
        <div className="section-card">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="eyebrow">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                ROI and cost comparison
              </div>
              <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight">Top automation metrics by segment.</h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-slate-600">
              Values are based on the selected entries from services.md.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-5">
            {automations.map((item) => (
              <a key={item.id} href={`#/${item.id}`} className={`roi-card focus-ring ${active.id === item.id ? "is-selected" : ""}`} style={{ "--accent": item.accent }}>
                <p className="text-sm font-bold text-slate-500">{item.industry}</p>
                <p className="mt-4 font-display text-3xl font-extrabold">{item.roi}</p>
                <p className="mt-2 text-sm text-slate-600">{item.fee}</p>
                <div className="mt-5 h-32 rounded-2xl bg-white/50 p-3">
                  <div className="flex h-full items-end">
                    <span className="comparison-bar" style={{ "--height": `${(item.roiMax / 450) * 100}%` }} />
                  </div>
                </div>
                <p className="mt-4 text-sm font-bold text-slate-700">{item.saved} {item.savedLabel}</p>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Pagination({ previous, next }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-4 sm:px-8 lg:px-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`#/${previous.id}`} className="page-link focus-ring" style={{ "--accent": previous.accent }}>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Previous</span>
            <span className="block font-display text-xl font-extrabold">{previous.industry}</span>
          </span>
        </a>
        <a href={`#/${next.id}`} className="page-link justify-end text-right focus-ring" style={{ "--accent": next.accent }}>
          <span>
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Next</span>
            <span className="block font-display text-xl font-extrabold">{next.industry}</span>
          </span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric-card">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-2 font-display text-2xl font-extrabold tracking-tight">{value}</p>
    </div>
  );
}

export default App;
