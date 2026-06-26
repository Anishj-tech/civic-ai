import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeIssue } from "../services/api";

export default function ReportIssuePage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [location, setLocation] = useState({
    city: "",
    area: "",
    landmark: "",
  });
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }, []);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile],
  );

  const onDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  const onDragLeave = () => setDragOver(false);

  const onFileChange = (e) => handleFile(e.target.files[0]);

  const handleAnalyze = async () => {
    try {
      console.log("Description:", description);
      console.log("Length:", description.length);

      setIsLoading(true);

      const result = await analyzeIssue(description);

      console.log("Backend Success:", result);

      setIsLoading(false);
      console.log("Before Navigate");

      navigate("/result", {
        state: {
          analysis: result.data,
          image: previewUrl,
          location: location,
        },
      });

      console.log("After Navigate");
    } catch (error) {
      console.error("Axios Error:", error);
      console.log("Backend Response:", error.response?.data);

      setIsLoading(false);

      alert(error.response?.data?.error || "Analysis failed");
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8FAFC" }}>
      {/* Top nav bar */}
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
        <span className="hidden rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 sm:block">
          Civic Issue Reporter
        </span>
      </nav>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <div
            className="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
            style={{ backgroundColor: "#E8EFF7", color: "#1E3A5F" }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: "#2F5D8C" }}
              ></span>
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: "#1E3A5F" }}
              ></span>
            </span>
            AI-Powered Analysis
          </div>
          <h1
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: "#1F2937" }}
          >
            Report Community Issue
          </h1>
          <p className="mt-2 text-base" style={{ color: "#6B7280" }}>
            Upload an image and let AI analyze the issue.
          </p>
        </div>

        <div className="space-y-6">
          {/* Upload Section */}
          <SectionCard step="1" title="Upload Image">
            <div
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onClick={() => !previewUrl && fileInputRef.current?.click()}
              className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-200 ${
                dragOver ? "scale-[1.01]" : ""
              } ${previewUrl ? "cursor-default border-transparent p-0" : "cursor-pointer p-10 hover:border-[#2F5D8C]"}`}
              style={{
                borderColor: previewUrl
                  ? "transparent"
                  : dragOver
                    ? "#1E3A5F"
                    : "#CBD5E1",
                backgroundColor: previewUrl
                  ? "transparent"
                  : dragOver
                    ? "#EFF6FF"
                    : "#F8FAFC",
                minHeight: previewUrl ? "auto" : "220px",
              }}
            >
              {previewUrl ? (
                <div className="relative w-full overflow-hidden rounded-xl">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="h-64 w-full rounded-xl object-cover shadow-md"
                  />
                  <div
                    className="absolute inset-0 flex flex-col items-end justify-end rounded-xl p-4"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(30,58,95,0.8) 0%, transparent 60%)",
                    }}
                  >
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-2 rounded-lg bg-white/20 px-3 py-1.5 backdrop-blur-sm">
                        <svg
                          className="h-4 w-4 text-white"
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
                        <span className="max-w-[180px] truncate text-xs font-medium text-white">
                          {selectedFile?.name}
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFile(null);
                          setPreviewUrl(null);
                        }}
                        className="rounded-lg bg-red-600/90 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: "#E8EFF7" }}
                  >
                    <svg
                      className="h-8 w-8"
                      style={{ color: "#1E3A5F" }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.338-2.32 5.75 5.75 0 011.3 11.095H6.75z"
                      />
                    </svg>
                  </div>
                  <p
                    className="mb-1 text-base font-semibold"
                    style={{ color: "#1F2937" }}
                  >
                    Drag & drop your image here
                  </p>
                  <p className="mb-5 text-sm" style={{ color: "#9CA3AF" }}>
                    Supports JPG, PNG, WEBP — up to 10MB
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:opacity-90 active:scale-95"
                    style={{ backgroundColor: "#2F5D8C" }}
                  >
                    Browse File
                  </button>
                </>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onFileChange}
            />
          </SectionCard>

          {/* Location Section */}
          <SectionCard step="2" title="Location Details">
            <div className="grid gap-4 sm:grid-cols-3">
              <InputField
                label="City"
                placeholder="e.g. Aurangabad"
                value={location.city}
                onChange={(v) => setLocation((p) => ({ ...p, city: v }))}
                icon={
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
                    />
                  </svg>
                }
              />
              <InputField
                label="Area / Locality"
                placeholder="e.g. Cidco Colony"
                value={location.area}
                onChange={(v) => setLocation((p) => ({ ...p, area: v }))}
                icon={
                  <svg
                    className="h-4 w-4"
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
                }
              />
              <InputField
                label="Landmark"
                placeholder="e.g. Near Bus Stand"
                value={location.landmark}
                onChange={(v) => setLocation((p) => ({ ...p, landmark: v }))}
                icon={
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                }
              />
            </div>
          </SectionCard>

          {/* Description Section */}
          <SectionCard step="3" title="Issue Description" badge="Optional">
            <label
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
              style={{ color: "#6B7280" }}
            >
              Additional Details
            </label>
            <textarea
              rows={4}
              placeholder="Provide additional details about the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full resize-none rounded-xl border px-4 py-3 text-sm transition-all duration-150 outline-none focus:ring-2"
              style={{
                borderColor: "#E2E8F0",
                color: "#1F2937",
                backgroundColor: "#FFFFFF",
                focusRingColor: "#2F5D8C",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#2F5D8C";
                e.target.style.boxShadow = "0 0 0 3px rgba(47,93,140,0.12)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#E2E8F0";
                e.target.style.boxShadow = "none";
              }}
            />
            <p
              className="mt-1.5 text-right text-xs"
              style={{ color: "#9CA3AF" }}
            >
              {description.length} characters
            </p>
          </SectionCard>

          {/* CTA Section */}
          <div className="pb-4">
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl px-8 py-4 text-base font-bold text-white shadow-lg transition-all duration-200 hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-80"
              style={{ backgroundColor: "#1E3A5F" }}
            >
              {/* shimmer effect */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-white/10 transition-transform duration-700 group-hover:translate-x-full" />

              {isLoading ? (
                <>
                  <svg
                    className="h-5 w-5 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                  <span>Analyzing with AI...</span>
                </>
              ) : (
                <>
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
                      d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
                    />
                  </svg>
                  <span>Analyze with AI</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </>
              )}
            </button>
            <p
              className="mt-3 text-center text-xs"
              style={{ color: "#9CA3AF" }}
            >
              Powered by CivicAI · Your data is private and secure
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionCard({ step, title, badge, children }) {
  return (
    <div
      className="rounded-2xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
      style={{ borderColor: "#E2E8F0" }}
    >
      <div className="mb-5 flex items-center gap-3">
        <div
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
          style={{ backgroundColor: "#1E3A5F" }}
        >
          {step}
        </div>
        <h2 className="text-base font-bold" style={{ color: "#1F2937" }}>
          {title}
        </h2>
        {badge && (
          <span
            className="rounded-full px-2.5 py-0.5 text-xs font-medium"
            style={{ backgroundColor: "#F1F5F9", color: "#64748B" }}
          >
            {badge}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function InputField({ label, placeholder, value, onChange, icon }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider"
        style={{ color: "#6B7280" }}
      >
        {label}
      </label>
      <div
        className="flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-all duration-150"
        style={{
          borderColor: focused ? "#2F5D8C" : "#E2E8F0",
          backgroundColor: "#FFFFFF",
          boxShadow: focused ? "0 0 0 3px rgba(47,93,140,0.12)" : "none",
        }}
      >
        <span style={{ color: focused ? "#2F5D8C" : "#9CA3AF" }}>{icon}</span>
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          style={{ color: "#1F2937" }}
        />
      </div>
    </div>
  );
}
