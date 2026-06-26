import { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Droplets,
  Trash2,
  Lightbulb,
  Upload,
  Brain,
  FileText,
  Radio,
  Zap,
  Users,
  BarChart3,
  ShieldCheck,
  TrendingUp,
  Layout,
  //   GitHub,
  //   ArrowRight,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Menu,
  X,
  Star,
  Activity,
} from "lucide-react";

// ─── Color tokens (kept in JS so Tailwind purge doesn't strip inline styles) ───
const C = {
  navy: "#1E3A5F",
  navyMid: "#2F5D8C",
  navyLight: "#3B72A8",
  bg: "#F8FAFC",
  card: "#FFFFFF",
  success: "#22C55E",
  alert: "#DC2626",
  text: "#1F2937",
  muted: "#6B7280",
  border: "#E5E9EF",
  borderLight: "#F1F5F9",
};

// ─── Reusable tiny components ───────────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <p
      className="text-xs font-bold tracking-widest uppercase mb-3"
      style={{ color: C.navyMid }}
    >
      {children}
    </p>
  );
}

function SectionTitle({ children, light = false }) {
  return (
    <h2
      className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4"
      style={{ color: light ? "#fff" : C.navy }}
    >
      {children}
    </h2>
  );
}

function SectionSub({ children, light = false }) {
  return (
    <p
      className="text-base leading-relaxed max-w-xl"
      style={{ color: light ? "rgba(255,255,255,0.65)" : C.muted }}
    >
      {children}
    </p>
  );
}

function Badge({ children, variant = "default" }) {
  const styles = {
    default: {
      background: "rgba(47,93,140,0.1)",
      color: C.navyMid,
      border: "1px solid rgba(47,93,140,0.2)",
    },
    high: {
      background: "rgba(220,38,38,0.1)",
      color: C.alert,
      border: "1px solid rgba(220,38,38,0.2)",
    },
    med: {
      background: "rgba(234,179,8,0.1)",
      color: "#B45309",
      border: "1px solid rgba(234,179,8,0.2)",
    },
    success: {
      background: "rgba(34,197,94,0.1)",
      color: "#166534",
      border: "1px solid rgba(34,197,94,0.2)",
    },
    white: {
      background: "rgba(255,255,255,0.12)",
      color: "rgba(255,255,255,0.8)",
      border: "1px solid rgba(255,255,255,0.2)",
    },
  };
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded"
      style={styles[variant]}
    >
      {children}
    </span>
  );
}

// ─── Counter hook ───────────────────────────────────────────────────────────

function useCountUp(target, duration = 1600, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

// ─── Intersection observer hook ────────────────────────────────────────────

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15, ...options },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
      style={{
        background: "rgba(248,250,252,0.94)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: `1px solid ${C.border}`,
        boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.08)" : "none",
        height: 60,
      }}
    >
      <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 no-underline">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: C.navy }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z"
                stroke="white"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="8" cy="8" r="2" fill="white" />
            </svg>
          </div>
          <span
            className="font-extrabold text-lg tracking-tight"
            style={{ color: C.navy }}
          >
            CivicAI
          </span>
          <span
            className="text-xs font-bold px-1.5 py-0.5 rounded"
            style={{
              background: "rgba(47,93,140,0.1)",
              color: C.navyMid,
              fontSize: 10,
              letterSpacing: "0.5px",
            }}
          >
            BETA
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {["Home", "Report Issue", "Dashboard", "How It Works"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium px-3 py-1.5 rounded-md transition-colors duration-150 no-underline"
              style={{ color: C.muted }}
              onMouseEnter={(e) => {
                e.target.style.color = C.navy;
                e.target.style.background = "rgba(30,58,95,0.06)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = C.muted;
                e.target.style.background = "transparent";
              }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="#"
            className="flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-lg border transition-all duration-150 no-underline"
            style={{
              border: `1px solid ${C.border}`,
              color: C.text,
              background: C.card,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f4f6f9";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = C.card;
            }}
          ></a>
          <a
            href="#"
            className="flex items-center gap-1.5 text-sm font-semibold px-4 py-1.5 rounded-lg transition-all duration-150 no-underline"
            style={{ background: C.navy, color: "#fff" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#17304f";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(30,58,95,0.3)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = C.navy;
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "none";
            }}
          >
            Get Started
            <ChevronRight size={14} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: C.text }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 border-t py-4 px-5 flex flex-col gap-2"
          style={{
            background: "rgba(248,250,252,0.97)",
            borderColor: C.border,
          }}
        >
          {["Home", "Report Issue", "Dashboard", "How It Works"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium py-2 no-underline"
              style={{ color: C.text }}
            >
              {item}
            </a>
          ))}
          <a
            href="#"
            className="mt-2 text-sm font-semibold text-center py-2.5 rounded-lg no-underline"
            style={{ background: C.navy, color: "#fff" }}
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── TICKER STRIP ────────────────────────────────────────────────────────────

const tickerItems = [
  "Pothole on MG Road — Severity: High",
  "Water Leak, Sector 15 — Severity: Critical",
  "Garbage Overflow, Park Ave — Resolved ✓",
  "Broken Streetlight, Station Rd — In Progress",
  "Road Cave-in, Civil Lines — Escalated",
  "Sewage Backup, Block 7 — Under Review",
];

function TickerStrip() {
  const doubled = [...tickerItems, ...tickerItems];
  return (
    <div
      className="overflow-hidden py-2.5 mt-[60px]"
      style={{
        background: C.navy,
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <style>{`
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .ticker-track { animation: ticker 22s linear infinite; }
      `}</style>
      <div className="ticker-track flex gap-8 w-max">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-2 text-xs font-medium whitespace-nowrap"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.25)" }}
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── HERO DASHBOARD MOCKUP ───────────────────────────────────────────────────

function HeroDashboard() {
  const issues = [
    {
      icon: "🕳️",
      name: "Road Pothole",
      loc: "MG Road, Near Bus Stop",
      badge: "HIGH",
      badgeVariant: "high",
      bg: "rgba(220,38,38,0.08)",
    },
    {
      icon: "💧",
      name: "Water Leakage",
      loc: "Sector 12, Block C",
      badge: "MED",
      badgeVariant: "med",
      bg: "rgba(234,179,8,0.08)",
    },
    {
      icon: "🗑️",
      name: "Garbage Overflow",
      loc: "Park Avenue",
      badge: "DONE ✓",
      badgeVariant: "success",
      bg: "rgba(34,197,94,0.08)",
    },
    {
      icon: "💡",
      name: "Streetlight Out",
      loc: "Station Road, Gate 3",
      badge: "IN PROGRESS",
      badgeVariant: "default",
      bg: "rgba(30,58,95,0.08)",
    },
  ];

  return (
    <div className="relative w-full max-w-lg">
      {/* Main card */}
      <div
        className="rounded-2xl overflow-hidden shadow-2xl"
        style={{ border: `1px solid ${C.border}`, background: C.card }}
      >
        {/* Window bar */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ background: C.navy }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span
            className="flex-1 text-center text-xs font-medium"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            civicai.in/dashboard
          </span>
          <span
            className="flex items-center gap-1 text-xs"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Live
          </span>
        </div>

        <div className="p-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-bold" style={{ color: C.navy }}>
              Issue Dashboard
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={{
                background: C.borderLight,
                border: `1px solid ${C.border}`,
                color: C.muted,
              }}
            >
              Today
            </span>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            {[
              ["247", "Active"],
              ["189", "Resolved"],
              ["94%", "Satisfaction"],
            ].map(([val, label]) => (
              <div
                key={label}
                className="rounded-lg p-3"
                style={{ background: C.bg, border: `1px solid ${C.border}` }}
              >
                <div
                  className="text-xl font-black tracking-tight"
                  style={{ color: C.navy }}
                >
                  {val}
                </div>
                <div
                  className="text-xs font-medium uppercase tracking-wide mt-0.5"
                  style={{ color: C.muted }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Issues list */}
          <div className="flex flex-col gap-2">
            {issues.map((issue, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-transform duration-200 cursor-default"
                style={{ background: C.bg, border: `1px solid ${C.border}` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base"
                  style={{ background: issue.bg }}
                >
                  {issue.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className="text-xs font-semibold truncate"
                    style={{ color: C.text }}
                  >
                    {issue.name}
                  </div>
                  <div className="text-xs truncate" style={{ color: C.muted }}>
                    {issue.loc}
                  </div>
                </div>
                <Badge variant={issue.badgeVariant}>{issue.badge}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating AI card */}
      <div
        className="absolute -bottom-5 -right-6 rounded-xl p-4 shadow-xl min-w-[200px]"
        style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          animation: "float 4s ease-in-out infinite",
        }}
      >
        <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }`}</style>
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-bold px-2 py-0.5 rounded"
            style={{
              background: C.navy,
              color: "#fff",
              letterSpacing: "0.4px",
            }}
          >
            AI
          </span>
          <span className="text-xs font-medium" style={{ color: C.muted }}>
            Analysis
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          {[
            ["Issue Type", "Road Damage", "normal"],
            ["Severity", "Critical", "red"],
            ["Risk Score", "9.2 / 10", "red"],
            ["Response", "48h SLA", "green"],
          ].map(([label, val, color]) => (
            <div key={label} className="flex justify-between items-center">
              <span className="text-xs" style={{ color: C.muted }}>
                {label}
              </span>
              <span
                className="text-xs font-bold"
                style={{
                  color:
                    color === "red"
                      ? C.alert
                      : color === "green"
                        ? C.success
                        : C.text,
                }}
              >
                {val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── HERO ───────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="pt-16 pb-20 px-5" style={{ background: C.bg }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[88vh]">
        {/* Left */}
        <div>
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6"
            style={{
              background: "rgba(47,93,140,0.08)",
              border: "1px solid rgba(47,93,140,0.15)",
              color: C.navyMid,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: C.success,
                animation: "ping 2s ease-in-out infinite",
              }}
            />
            <style>{`@keyframes ping{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(0.8)}}`}</style>
            Live Issue Monitoring
          </div>

          <h1
            className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.08] mb-5"
            style={{ color: C.navy }}
          >
            AI-Powered{" "}
            <span
              className="border-b-4"
              style={{ borderColor: "rgba(47,93,140,0.35)", color: C.navyMid }}
            >
              Community
            </span>
            <br />
            Problem Solver
          </h1>

          <p
            className="text-lg leading-relaxed mb-8 max-w-md"
            style={{ color: C.muted }}
          >
            Report potholes, garbage dumps, water leaks, and damaged
            streetlights instantly. Our AI analyzes, prioritizes, and routes
            your issue to the right authority — automatically.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href="#"
              className="inline-flex items-center gap-2 font-semibold px-5 py-3 rounded-lg transition-all duration-200 no-underline text-sm"
              style={{ background: C.navy, color: "#fff" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#17304f";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(30,58,95,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = C.navy;
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <MapPin size={16} />
              Report an Issue
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-semibold px-5 py-3 rounded-lg transition-all duration-200 no-underline text-sm"
              style={{
                border: `1.5px solid ${C.navy}`,
                color: C.navy,
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(30,58,95,0.05)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "none";
              }}
            >
              <Layout size={16} />
              View Dashboard
            </a>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-3">
            <div className="flex">
              {["RK", "PM", "AS", "NK"].map((init, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 flex-shrink-0"
                  style={{
                    background: [C.navyMid, "#2e6da4", "#3a7fc1", C.navy][i],
                    borderColor: C.bg,
                    marginLeft: i === 0 ? 0 : -8,
                    zIndex: 4 - i,
                    position: "relative",
                  }}
                >
                  {init}
                </div>
              ))}
            </div>
            <span className="text-sm" style={{ color: C.muted }}>
              <strong style={{ color: C.text }}>1,000+ citizens</strong> already
              reporting issues
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center lg:justify-end">
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}

// ─── COMMUNITY ISSUES ────────────────────────────────────────────────────────

const issueCards = [
  {
    icon: <MapPin size={22} />,
    title: "Potholes",
    desc: "Dangerous road craters that damage vehicles and risk accidents. AI detects depth, width, and hazard radius instantly.",
    count: "340+",
    bg: "rgba(220,38,38,0.07)",
    color: C.alert,
  },
  {
    icon: <Droplets size={22} />,
    title: "Water Leakage",
    desc: "Burst pipes and faulty mains waste thousands of litres daily. AI classifies severity and routes to water authority.",
    count: "120+",
    bg: "rgba(59,130,246,0.07)",
    color: "#2563EB",
  },
  {
    icon: <Trash2 size={22} />,
    title: "Garbage Overflow",
    desc: "Overflowing bins create health hazards. AI identifies dump size, contamination type and urgency level.",
    count: "215+",
    bg: "rgba(34,197,94,0.07)",
    color: "#166534",
  },
  {
    icon: <Lightbulb size={22} />,
    title: "Broken Streetlights",
    desc: "Dark roads increase crime and accident risk. AI detects outage zones and maps affected lighting grid automatically.",
    count: "87+",
    bg: "rgba(234,179,8,0.07)",
    color: "#B45309",
  },
];

function IssuesSection() {
  const [ref, inView] = useInView();
  return (
    <section
      ref={ref}
      className="py-24 px-5"
      style={{
        background: C.card,
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <SectionLabel>Community Issues</SectionLabel>
          <SectionTitle>The problems your city faces every day</SectionTitle>
          <SectionSub>
            From potholes to broken infrastructure — citizens deal with these
            daily. CivicAI makes reporting fast, smart, and effective.
          </SectionSub>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {issueCards.map((card, i) => (
            <div
              key={i}
              className="rounded-xl p-7 transition-all duration-200 cursor-default"
              style={{
                background: C.bg,
                border: `1px solid ${C.border}`,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s, box-shadow 0.2s, border-color 0.2s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 32px rgba(0,0,0,0.08)";
                e.currentTarget.style.borderColor = card.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = C.border;
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: card.bg,
                  border: `1px solid ${card.color}20`,
                  color: card.color,
                }}
              >
                {card.icon}
              </div>
              <h3
                className="text-base font-bold mb-2"
                style={{ color: C.navy }}
              >
                {card.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: C.muted }}
              >
                {card.desc}
              </p>
              <div
                className="pt-3 text-xs font-medium flex items-center gap-1"
                style={{ borderTop: `1px solid ${C.border}`, color: C.muted }}
              >
                <strong style={{ color: C.navy }}>{card.count}</strong> reported
                this month
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ────────────────────────────────────────────────────────────

const steps = [
  {
    num: "01",
    icon: <Upload size={28} />,
    title: "Upload Image",
    desc: "Snap a photo of any civic issue with your phone. Any format, any quality — our AI handles the rest.",
  },
  {
    num: "02",
    icon: <Brain size={28} />,
    title: "AI Analyzes Issue",
    desc: "Gemini Vision identifies issue type, assesses severity, calculates a risk score, and geolocates the problem.",
  },
  {
    num: "03",
    icon: <FileText size={28} />,
    title: "Generate Smart Report",
    desc: "A structured, official-grade report is generated instantly with recommended actions, authority, and timeline.",
  },
  {
    num: "04",
    icon: <Radio size={28} />,
    title: "Track Resolution",
    desc: "Receive real-time updates as your issue moves through the pipeline. Community verification keeps reports accountable.",
  },
];

function HowItWorks() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} className="py-24 px-5" style={{ background: C.bg }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <SectionLabel>How It Works</SectionLabel>
          <SectionTitle>From photo to action in minutes</SectionTitle>
          <SectionSub>
            A streamlined four-step process that takes a citizen's photo and
            transforms it into an official, AI-verified, tracked civic report.
          </SectionSub>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border"
          style={{ background: C.border, borderColor: C.border }}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              className="p-8"
              style={{
                background: C.card,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
              }}
            >
              <span
                className="text-xs font-bold tracking-wider uppercase px-2 py-1 rounded mb-5 inline-block"
                style={{
                  background: "rgba(47,93,140,0.08)",
                  color: C.navyMid,
                  border: "1px solid rgba(47,93,140,0.15)",
                }}
              >
                Step {step.num}
              </span>
              <div className="mb-4" style={{ color: C.navyMid }}>
                {step.icon}
              </div>
              <h3
                className="text-base font-bold mb-2.5"
                style={{ color: C.navy }}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FEATURES ────────────────────────────────────────────────────────────────

const features = [
  {
    icon: <Zap size={20} />,
    title: "AI Issue Detection",
    tag: "Gemini Vision · Multimodal",
    desc: "Advanced image analysis identifies issue type, estimates affected area, and classifies infrastructure damage with high accuracy.",
  },
  {
    icon: <BarChart3 size={20} />,
    title: "Smart Prioritization",
    tag: "Risk Scoring · Impact Model",
    desc: "Each report receives a severity score and priority rank based on public safety risk, frequency, and community impact.",
  },
  {
    icon: <Users size={20} />,
    title: "Community Verification",
    tag: "Crowd Validation · Trust Layer",
    desc: "Citizens upvote and verify reports — building a trust layer that prevents spam and amplifies genuine issues.",
  },
  {
    icon: <Activity size={20} />,
    title: "Real-Time Tracking",
    tag: "Live Status · Push Alerts",
    desc: "Full lifecycle visibility from submission to resolution. Push notifications keep reporters informed at every stage.",
  },
  {
    icon: <TrendingUp size={20} />,
    title: "Predictive Insights",
    tag: "Pattern Analysis · Forecasting",
    desc: "Identify recurring hotspots before they become crises. Predictive models surface infrastructure risk zones for proactive maintenance.",
  },
  {
    icon: <Layout size={20} />,
    title: "Transparency Dashboard",
    tag: "Public Portal · Gov. API",
    desc: "Open dashboards for citizens and authorities showing resolution rates, response times, and departmental accountability scores.",
  },
];

function Features() {
  const [ref, inView] = useInView();
  return (
    <section
      ref={ref}
      className="py-24 px-5"
      style={{
        background: C.card,
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <SectionLabel>Platform Features</SectionLabel>
          <SectionTitle>Built for real civic impact</SectionTitle>
          <SectionSub>
            Every feature is designed around one goal: getting civic issues
            resolved faster, with full transparency and accountability.
          </SectionSub>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="rounded-xl p-7 transition-all duration-200 cursor-default group"
              style={{
                background: C.bg,
                border: `1px solid ${C.border}`,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s, box-shadow 0.2s, border-color 0.2s, background 0.2s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = C.card;
                e.currentTarget.style.borderColor = "rgba(47,93,140,0.35)";
                e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = C.bg;
                e.currentTarget.style.borderColor = C.border;
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-5"
                style={{ background: C.navy, color: "#fff" }}
              >
                {f.icon}
              </div>
              <h3 className="text-sm font-bold mb-1" style={{ color: C.navy }}>
                {f.title}
              </h3>
              <span
                className="text-xs font-medium block mb-3"
                style={{ color: C.navyMid }}
              >
                {f.tag}
              </span>
              <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── AI ANALYSIS PREVIEW ─────────────────────────────────────────────────────

function AIShowcase() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} className="py-24 px-5" style={{ background: C.navy }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <SectionLabel>AI Analysis Engine</SectionLabel>
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4"
            style={{ color: "#fff" }}
          >
            From image to insight in under 3 seconds
          </h2>
          <p
            className="text-base leading-relaxed mb-8"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Our Gemini-powered engine processes civic images and generates
            structured, authoritative reports that meet government documentation
            standards.
          </p>
          <div className="flex flex-col gap-3">
            {[
              "Classifies 12+ issue types with sub-category detection",
              "Risk scores calibrated against municipal safety standards",
              "Auto-routes to correct government department or authority",
              "Generates SLA-bound resolution timelines per severity level",
              "Multilingual report generation for regional authorities",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={16}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: C.success }}
                />
                <span
                  className="text-sm leading-snug"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Glass card */}
        <div
          className="rounded-2xl p-7"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.15)",
            backdropFilter: "blur(16px)",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between pb-5 mb-5"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}
          >
            <span
              className="text-sm font-bold"
              style={{ color: "rgba(255,255,255,0.9)" }}
            >
              AI Analysis Report · #R-2847
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded"
              style={{
                background: "rgba(220,38,38,0.25)",
                color: "#fca5a5",
                border: "1px solid rgba(220,38,38,0.3)",
              }}
            >
              CRITICAL
            </span>
          </div>

          {/* Image placeholder */}
          <div
            className="rounded-xl h-32 flex items-center justify-center mb-6 overflow-hidden relative"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg,#374151 0%,#1f2937 60%,#111827 100%)",
              }}
            />
            <svg
              className="relative z-10 opacity-60"
              width="200"
              height="80"
              viewBox="0 0 200 80"
              fill="none"
            >
              <ellipse
                cx="50"
                cy="42"
                rx="20"
                ry="11"
                fill="#111827"
                stroke="#6B7280"
                strokeWidth="0.5"
              />
              <ellipse
                cx="82"
                cy="32"
                rx="13"
                ry="8"
                fill="#111827"
                stroke="#6B7280"
                strokeWidth="0.5"
              />
              <path
                d="M20 10 Q35 25 30 40 Q40 55 25 68"
                stroke="#9CA3AF"
                strokeWidth="1.5"
                strokeDasharray="3,2"
              />
              <ellipse
                cx="145"
                cy="42"
                rx="16"
                ry="9"
                fill="#111827"
                stroke="#6B7280"
                strokeWidth="0.5"
              />
              <path
                d="M125 15 Q142 30 138 50 Q148 58 145 72"
                stroke="#9CA3AF"
                strokeWidth="1.5"
                strokeDasharray="3,2"
              />
              <text
                x="6"
                y="78"
                fontSize="7"
                fill="#4B5563"
                fontFamily="monospace"
              >
                AI-ANALYZED · ROAD SURFACE · NH-753
              </text>
            </svg>
          </div>

          {/* Fields */}
          <div className="flex flex-col gap-3 mb-5">
            {[
              ["Issue Type", "Road Damage — Severe Pothole", "normal"],
              ["Severity", "High — Immediate Hazard", "red"],
              ["Authority", "PWD Road Maintenance Dept.", "normal"],
              ["Location", "MG Road, 19.8762°N, 75.3433°E", "normal"],
            ].map(([label, val, color]) => (
              <div key={label} className="flex justify-between items-center">
                <span
                  className="text-xs"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {label}
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{
                    color:
                      color === "red" ? "#fca5a5" : "rgba(255,255,255,0.88)",
                  }}
                >
                  {val}
                </span>
              </div>
            ))}
          </div>

          {/* Risk score bar */}
          <div className="mb-5">
            <div className="flex justify-between mb-1.5">
              <span
                className="text-xs"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Risk Score
              </span>
              <span className="text-xs font-bold" style={{ color: "#fca5a5" }}>
                9.2 / 10
              </span>
            </div>
            <div
              className="h-1.5 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg,#ef4444,#dc2626)",
                  width: inView ? "92%" : "0%",
                  transition: "width 1.4s cubic-bezier(0.16,1,0.3,1) 0.6s",
                }}
              />
            </div>
          </div>

          {/* Action box */}
          <div
            className="rounded-xl p-4 mb-5"
            style={{
              background: "rgba(220,38,38,0.12)",
              border: "1px solid rgba(220,38,38,0.25)",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle size={13} style={{ color: "#fca5a5" }} />
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "#fca5a5" }}
              >
                Recommended Action
              </span>
            </div>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              Immediate road repair required within 48 hours. Area poses severe
              vehicle and pedestrian risk. Temporary barricading advised pending
              repair.
            </p>
          </div>

          {/* Footer */}
          <div
            className="flex items-center gap-2 pt-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
          >
            <span
              className="text-xs"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              Powered by
            </span>
            <span
              className="text-xs font-bold px-2 py-0.5 rounded"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              Gemini Vision API
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── IMPACT STATS ─────────────────────────────────────────────────────────────

const stats = [
  {
    target: 1000,
    suffix: "+",
    label: "Issues Reported",
    sub: "Across 50+ localities",
  },
  {
    target: 750,
    suffix: "+",
    label: "Issues Resolved",
    sub: "Verified closures",
  },
  {
    target: 50,
    suffix: "+",
    label: "Communities",
    sub: "Cities and towns served",
  },
  {
    target: 95,
    suffix: "%",
    label: "Satisfaction Rate",
    sub: "From post-resolution surveys",
  },
];

function StatBox({ stat, start }) {
  const val = useCountUp(stat.target, 1600, start);
  return (
    <div className="py-10 px-8 text-center" style={{ background: C.card }}>
      <div
        className="text-4xl sm:text-5xl font-black tracking-tight mb-2"
        style={{ color: C.navy, letterSpacing: "-2px", lineHeight: 1 }}
      >
        {val.toLocaleString()}
        {stat.suffix}
      </div>
      <div className="text-sm font-semibold mb-1" style={{ color: C.text }}>
        {stat.label}
      </div>
      <div className="text-xs" style={{ color: C.muted }}>
        {stat.sub}
      </div>
    </div>
  );
}

function ImpactStats() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} className="py-24 px-5" style={{ background: C.bg }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <SectionLabel>Platform Impact</SectionLabel>
          <SectionTitle>Numbers that matter to communities</SectionTitle>
        </div>
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border"
          style={{ background: C.border, borderColor: C.border }}
        >
          {stats.map((stat, i) => (
            <StatBox key={i} stat={stat} start={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    text: "I reported a pothole that had been ignored for 6 months. CivicAI sent daily updates. It was fixed within 3 days. I actually cried.",
    name: "Rashmi Patil",
    role: "Resident, Aurangabad",
    init: "RP",
    color: C.navy,
  },
  {
    text: "As a local councillor, CivicAI has been a game changer. The AI-prioritized reports mean I know exactly where to focus resources every morning.",
    name: "Arjun Kumar",
    role: "Ward Councillor, Ward 14",
    init: "AK",
    color: C.navyMid,
  },
  {
    text: "The streetlight outside my building was out for weeks. One photo, one report. The AI knew which department to contact. Fixed next morning.",
    name: "Neha Sharma",
    role: "Citizen, Pune",
    init: "NS",
    color: "#3a7fc1",
  },
];

function Testimonials() {
  const [ref, inView] = useInView();
  return (
    <section
      ref={ref}
      className="py-24 px-5"
      style={{
        background: C.card,
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <SectionLabel>Citizen Testimonials</SectionLabel>
          <SectionTitle>Heard from our communities</SectionTitle>
          <SectionSub>
            Real stories from citizens who used CivicAI to get their issues
            noticed and resolved.
          </SectionSub>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-xl p-7 transition-all duration-200"
              style={{
                background: C.bg,
                border: `1px solid ${C.border}`,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s, box-shadow 0.2s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    fill="#F59E0B"
                    style={{ color: "#F59E0B" }}
                  />
                ))}
              </div>
              <p
                className="text-sm leading-relaxed mb-6 italic"
                style={{ color: C.muted }}
              >
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.init}
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: C.text }}>
                    {t.name}
                  </div>
                  <div className="text-xs" style={{ color: C.muted }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  return (
    <section className="py-24 px-5 text-center" style={{ background: C.navy }}>
      <div className="max-w-2xl mx-auto">
        <div
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6"
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          <ShieldCheck size={12} />
          Civic-Tech · Open Source · AI-Powered
        </div>
        <h2
          className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4"
          style={{ color: "#fff" }}
        >
          Help build better communities
        </h2>
        <p
          className="text-base mb-10 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          Join thousands of citizens using AI to make their cities safer,
          cleaner, and more responsive. One report at a time.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3.5 rounded-lg transition-all duration-200 no-underline text-sm"
            style={{ background: "#fff", color: C.navy }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <MapPin size={16} />
            Report an Issue
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3.5 rounded-lg transition-all duration-200 no-underline text-sm"
            style={{
              background: "transparent",
              color: "rgba(255,255,255,0.9)",
              border: "1.5px solid rgba(255,255,255,0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)";
              e.currentTarget.style.background = "rgba(255,255,255,0.07)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "none";
            }}
          >
            <Layout size={16} />
            Explore Dashboard
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  const cols = [
    {
      title: "Quick Links",
      links: ["Home", "Report Issue", "Dashboard", "Issue Map"],
    },
    {
      title: "Resources",
      links: ["API Docs", "Changelog", "Status"],
    },
    {
      title: "Contact",
      links: ["hello@civicai.in", "Twitter / X", "LinkedIn", "Press Kit"],
    },
  ];

  return (
    <footer style={{ background: C.text, color: "rgba(255,255,255,0.65)" }}>
      <div className="max-w-6xl mx-auto px-5 pt-14 pb-8">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-10 pb-10"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}
        >
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.12)" }}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="8" cy="8" r="2" fill="white" />
                </svg>
              </div>
              <span className="font-extrabold text-base text-white">
                CivicAI
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              AI-powered civic issue reporting that connects citizens to
              government. Faster resolution. Greater accountability. Better
              cities.
            </p>
          </div>

          {/* Columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{
                  color: "rgba(255,255,255,0.85)",
                  letterSpacing: "0.6px",
                }}
              >
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm no-underline transition-colors duration-150"
                      style={{ color: "rgba(255,255,255,0.45)" }}
                      onMouseEnter={(e) => {
                        e.target.style.color = "rgba(255,255,255,0.88)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = "rgba(255,255,255,0.45)";
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            © 2025 CivicAI. Built for communities, powered by AI.
          </span>
          <div className="flex gap-2">
            {["Open Source", "Gemini Powered", "Gov-Tech Ready"].map(
              (badge) => (
                <span
                  key={badge}
                  className="text-xs px-2.5 py-1 rounded"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  {badge}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE WRAPPER ─────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100vh",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <Navbar />
      <TickerStrip />
      <Hero />
      <IssuesSection />
      <HowItWorks />
      <Features />
      <AIShowcase />
      <ImpactStats />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}
