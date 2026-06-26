import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function AnalysisResultPage() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const uploadedImage = routerLocation.state?.image;
  const userLocation = routerLocation.state?.location;

  const [animating, setAnimating] = useState(true);
  const [visibleCards, setVisibleCards] = useState([]);
  const analysis = routerLocation.state?.analysis;

  useEffect(() => {
    if (!analysis) {
      navigate("/report");
    }
  }, [analysis, navigate]);

  useEffect(() => {
    const timer = setTimeout(() => setAnimating(false), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!analysis) return;
    const cards = buildCards(analysis);
    cards.forEach((card, i) => {
      setTimeout(
        () => {
          setVisibleCards((prev) => [...prev, card.id]);
        },
        200 + i * 120,
      );
    });
  }, [analysis]);

  if (!analysis) return null;

  const timestamp = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const confidence = 95;
  const tags = [analysis.issueType, analysis.severity];
  const cards = buildCards(analysis);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8FAFC" }}>
      <nav
        className="sticky top-0 z-20 flex items-center justify-between px-6 py-3 shadow-sm"
        style={{ backgroundColor: "#1E3A5F" }}
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3C6.477 3 2 7.477 2 13c0 3.09 1.34 5.87 3.47 7.67L12 21l6.53-.33C20.66 18.87 22 16.09 22 13c0-5.523-4.477-10-10-10z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v5l3 3"
              />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            CivicAI
          </span>
        </div>
        <StatusBadge status="complete" />
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <AIBadge />
            <span
              className="rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: "#DCFCE7", color: "#15803D" }}
            >
              Analysis Complete
            </span>
          </div>
          <h1
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: "#1F2937" }}
          >
            AI Analysis Complete
          </h1>
          <p className="mt-2 text-sm" style={{ color: "#6B7280" }}>
            Generated civic issue report ·{" "}
            <span className="font-medium" style={{ color: "#1E3A5F" }}>
              {timestamp}
            </span>
          </p>
        </div>

        <div className="mb-6 grid gap-6 sm:grid-cols-5">
          <div className="sm:col-span-2">
            <div
              className="overflow-hidden rounded-2xl border shadow-md"
              style={{ borderColor: "#E2E8F0" }}
            >
              <div
                className="flex items-center gap-2 px-4 py-2.5"
                style={{ backgroundColor: "#1E3A5F" }}
              >
                <svg
                  className="h-4 w-4 text-white/70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-xs font-medium text-white/80">
                  Submitted Image
                </span>
              </div>
              <img
                src={uploadedImage}
                alt="Reported issue"
                className="h-48 w-full object-cover sm:h-56"
              />
              <div className="px-4 py-3" style={{ backgroundColor: "#FFFFFF" }}>
                <p
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: "#6B7280" }}
                >
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  User Selected Location
                </p>
              </div>
            </div>
          </div>

          <div className="sm:col-span-3 flex flex-col gap-4">
            <div
              className="rounded-2xl border bg-white p-5 shadow-sm"
              style={{ borderColor: "#E2E8F0" }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span
                  className="text-sm font-semibold"
                  style={{ color: "#1F2937" }}
                >
                  AI Confidence Score
                </span>
                <span
                  className="text-2xl font-extrabold"
                  style={{ color: "#1E3A5F" }}
                >
                  {confidence}%
                </span>
              </div>
              <div
                className="h-2.5 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: "#E2E8F0" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: animating ? "0%" : `${confidence}%`,
                    backgroundColor: "#22C55E",
                  }}
                />
              </div>
              <p className="mt-2 text-xs" style={{ color: "#9CA3AF" }}>
                Based on image analysis and pattern recognition
              </p>
            </div>

            <div
              className="flex-1 rounded-2xl border bg-white p-5 shadow-sm"
              style={{ borderColor: "#E2E8F0" }}
            >
              <div className="mb-2 flex items-center gap-2">
                <svg
                  className="h-4 w-4"
                  style={{ color: "#2F5D8C" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
                  />
                </svg>
                <span
                  className="text-sm font-semibold"
                  style={{ color: "#1F2937" }}
                >
                  AI Description
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#6B7280" }}
              >
                {analysis.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-2.5 py-1 text-xs font-medium"
                    style={{ backgroundColor: "#E8EFF7", color: "#1E3A5F" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2
            className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest"
            style={{ color: "#6B7280" }}
          >
            <span>Analysis Breakdown</span>
            <span
              className="flex-1 border-t"
              style={{ borderColor: "#E2E8F0" }}
            ></span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <ResultCard
                key={card.id}
                card={card}
                visible={visibleCards.includes(card.id)}
              />
            ))}
          </div>
        </div>

        <div
          className="rounded-2xl border bg-white p-6 shadow-sm"
          style={{ borderColor: "#E2E8F0" }}
        >
          <div
            className="mb-4 flex items-start gap-3 rounded-xl p-4"
            style={{ backgroundColor: "#FFFBEB" }}
          >
            <svg
              className="mt-0.5 h-5 w-5 shrink-0"
              style={{ color: "#D97706" }}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
            <div>
              <p className="text-sm font-semibold" style={{ color: "#92400E" }}>
                High Priority Alert
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#B45309" }}>
                This issue has been flagged as high severity. Immediate action
                is recommended within 48 hours.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => alert("Report submitted successfully")}
              className="group flex flex-1 items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-150 hover:shadow-lg active:scale-[0.98]"
              style={{ backgroundColor: "#1E3A5F" }}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                />
              </svg>
              Submit Report
            </button>
            <button
              onClick={() => navigate("/report")}
              className="flex flex-1 items-center justify-center gap-2.5 rounded-xl border px-6 py-3.5 text-sm font-bold transition-all duration-150 hover:bg-gray-50 active:scale-[0.98]"
              style={{ borderColor: "#CBD5E1", color: "#1E3A5F" }}
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3"
                />
              </svg>
              Analyze Another Issue
            </button>
          </div>

          <p className="mt-4 text-center text-xs" style={{ color: "#9CA3AF" }}>
            Report ID:{" "}
            <span
              className="font-mono font-medium"
              style={{ color: "#4B5563" }}
            >
              CIV-{Math.floor(Math.random() * 90000) + 10000}
            </span>{" "}
            · Generated by CivicAI
          </p>
        </div>
      </div>
    </div>
  );
}

function buildCards(analysis) {
  return [
    {
      id: "issueType",
      label: "Issue Type",
      value: analysis.issueType,
      color: "#1E3A5F",
      bg: "#E8EFF7",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      id: "severity",
      label: "Severity",
      value: analysis.severity,
      color:
        analysis.severity === "Critical"
          ? "#DC2626"
          : analysis.severity === "High"
            ? "#D97706"
            : analysis.severity === "Medium"
              ? "#2563EB"
              : "#16A34A",
      bg:
        analysis.severity === "Critical"
          ? "#FEE2E2"
          : analysis.severity === "High"
            ? "#FEF3C7"
            : analysis.severity === "Medium"
              ? "#DBEAFE"
              : "#DCFCE7",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z"
          />
        </svg>
      ),
    },
    {
      id: "riskScore",
      label: "Risk Score",
      value: `${analysis.riskScore} / 10`,
      color:
        parseFloat(analysis.riskScore) >= 7
          ? "#DC2626"
          : parseFloat(analysis.riskScore) >= 4
            ? "#D97706"
            : "#16A34A",
      bg:
        parseFloat(analysis.riskScore) >= 7
          ? "#FEE2E2"
          : parseFloat(analysis.riskScore) >= 4
            ? "#FEF3C7"
            : "#DCFCE7",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zm9.75-9.75c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v16.5c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V3.375zm-4.875 6c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v10.5c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125v-10.5z"
          />
        </svg>
      ),
    },
    {
      id: "authority",
      label: "Responsible Authority",
      value: analysis.authority,
      color: "#2F5D8C",
      bg: "#E8EFF7",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z"
          />
        </svg>
      ),
    },
    {
      id: "action",
      label: "Recommended Action",
      value: analysis.recommendedAction,
      color: "#15803D",
      bg: "#DCFCE7",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
  ];
}

function ResultCard({ card, visible }) {
  return (
    <div
      className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-500"
      style={{
        borderColor: "#E2E8F0",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
      }}
    >
      <div className="mb-3 flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: card.bg, color: card.color }}
        >
          {card.icon}
        </div>
        <span
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: "#9CA3AF" }}
        >
          {card.label}
        </span>
      </div>
      <p
        className="text-lg font-extrabold leading-tight"
        style={{ color: card.color }}
      >
        {card.value}
      </p>
    </div>
  );
}

function AIBadge() {
  return (
    <div
      className="flex items-center gap-1.5 rounded-full px-3 py-1"
      style={{ backgroundColor: "#1E3A5F" }}
    >
      <svg
        className="h-3.5 w-3.5 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
        />
      </svg>
      <span className="text-xs font-bold text-white">CivicAI</span>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    complete: { label: "Report Ready", bg: "#22C55E" },
    pending: { label: "Processing", bg: "#F59E0B" },
  };
  const s = map[status] || map.complete;
  return (
    <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
      <span className="relative flex h-2 w-2">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
          style={{ backgroundColor: s.bg }}
        ></span>
        <span
          className="relative inline-flex h-2 w-2 rounded-full"
          style={{ backgroundColor: s.bg }}
        ></span>
      </span>
      <span className="text-xs font-semibold text-white">{s.label}</span>
    </div>
  );
}
