"use client";
import { useState } from "react";

const baseButton = {
  borderRadius: "10px",
  fontWeight: 600,
  fontFamily: "var(--font-body)",
  letterSpacing: "0.01em",
  cursor: "pointer",
  transition: "all 0.18s ease",
  border: "1px solid transparent",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  lineHeight: 1,
} as const;

const variants = [
  {
    label: "Primary",
    style: { background: "#F2C94C", color: "#0A1A33", boxShadow: "0 4px 14px rgba(242,201,76,0.35)" },
    hover: { background: "#e6bc3a", boxShadow: "0 8px 20px rgba(242,201,76,0.4)", transform: "translateY(-2px)" },
    intent: "The dominant action. One per view — overuse destroys hierarchy.",
  },
  {
    label: "Secondary",
    style: { background: "#ffffff", color: "#0A1A33", border: "1.5px solid rgba(20,34,53,0.15)" },
    hover: { background: "#f3f4f6", transform: "translateY(-1px)" },
    intent: "Supporting action. Pairs with Primary to offer an alternative without competing.",
  },
  {
    label: "Ghost",
    style: { background: "transparent", color: "#4b5563" },
    hover: { background: "rgba(20,34,53,0.05)" },
    intent: "Lowest visual weight. Used for tertiary actions like Cancel or Learn more.",
  },
  {
    label: "Dark",
    style: { background: "#0A1A33", color: "#ffffff" },
    hover: { background: "#142235", transform: "translateY(-1px)", boxShadow: "0 8px 20px rgba(10,26,51,0.25)" },
    intent: "Brand authority. Used on light backgrounds when Primary feels too loud.",
  },
  {
    label: "Destructive",
    style: { background: "#b84040", color: "#ffffff", boxShadow: "0 4px 12px rgba(184,64,64,0.2)" },
    hover: { background: "#a23434", boxShadow: "0 6px 18px rgba(184,64,64,0.3)", transform: "translateY(-1px)" },
    intent: "Signals irreversible action. Always paired with a confirmation step.",
  },
  {
    label: "Disabled",
    style: { background: "#e5e7eb", color: "#9ca3af", cursor: "not-allowed", boxShadow: "none" },
    hover: {},
    intent: "Communicates unavailability. Never hide — disable so users understand why.",
    disabled: true,
  },
];

const sizes = [
  { label: "Small",   padding: "8px 14px",  fontSize: "12px" },
  { label: "Default", padding: "11px 20px", fontSize: "14px" },
  { label: "Large",   padding: "15px 28px", fontSize: "16px" },
];

function SectionLabel({ label, intent }: { label: string; intent: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "12px" }}>
      <div style={{
        fontSize: "11px",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#9ca3af",
        fontWeight: 700,
        fontFamily: "var(--font-body)",
        whiteSpace: "nowrap",
      }}>
        {label}
      </div>
      <div style={{
        fontSize: "13px",
        color: "#6b7280",
        fontFamily: "var(--font-body)",
        fontStyle: "italic",
      }}>
        {intent}
      </div>
    </div>
  );
}

function HoverButton({
  variant,
  padding,
  fontSize,
  children,
}: {
  variant: (typeof variants)[0];
  padding: string;
  fontSize: string;
  children: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      disabled={variant.disabled}
      style={{
        ...baseButton,
        ...variant.style,
        padding,
        fontSize,
        ...(hovered && !variant.disabled ? variant.hover : {}),
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
}

function LoadingButton() {
  const [loading, setLoading] = useState(false);
  return (
    <button
      style={{
        ...baseButton,
        ...variants[0].style,
        padding: "11px 20px",
        fontSize: "14px",
        opacity: loading ? 0.8 : 1,
        minWidth: "130px",
      }}
      onClick={() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
      }}
    >
      {loading ? (
        <>
          <svg width="14" height="14" viewBox="0 0 24 24" style={{ animation: "spin 0.8s linear infinite" }}>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <circle cx="12" cy="12" r="10" stroke="#0A1A33" strokeWidth="3" fill="none" strokeDasharray="40" strokeDashoffset="10" />
          </svg>
          Saving…
        </>
      ) : (
        "Click to Load"
      )}
    </button>
  );
}

export default function ButtonsShowcase() {
  return (
    <section style={{ padding: "96px 24px", background: "linear-gradient(to bottom, #fcfaf6, #ffffff)" }}>
      {/* ✅ maxWidth fixed to 960px */}
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "64px" }}>
          <p style={{
            fontSize: "11px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--color-accent)", // ✅ accessible contrast
            fontWeight: 700,
            margin: "0 0 14px 0",
            fontFamily: "var(--font-body)",
          }}>
            Actions
          </p>
          <h2 style={{
            fontSize: "42px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            fontWeight: 700,
            margin: "0 0 16px 0",
            maxWidth: "700px",
            fontFamily: "var(--font-heading)",
            color: "#0A1A33",
          }}>
            Buttons direct attention. Every variant has a rank.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            Visual weight is hierarchy made visible. Primary commands. Secondary
            supports. Ghost steps back. The system only works when each role is
            respected.
          </p>
        </div>

        {/* Variants */}
        <SectionLabel
          label="Variants"
          intent="Each button has a rank. Never use two Primary buttons side by side."
        />
        <div style={{
          background: "white",
          border: "1px solid rgba(20,34,53,0.08)",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          marginBottom: "40px",
        }}>
          {variants.map((variant, i) => (
            <div
              key={variant.label}
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                gap: "32px",
                alignItems: "center",
                padding: "24px 32px",
                borderBottom: i !== variants.length - 1 ? "1px solid rgba(20,34,53,0.06)" : "none",
              }}
            >
              <HoverButton variant={variant} padding="11px 20px" fontSize="14px">
                {variant.label}
              </HoverButton>
              <div style={{
                fontSize: "14px",
                lineHeight: 1.7,
                color: "#6b7280",
                fontFamily: "var(--font-body)",
                fontStyle: "italic",
              }}>
                {variant.intent}
              </div>
            </div>
          ))}
        </div>

        {/* Sizes */}
        <SectionLabel
          label="Sizes"
          intent="Match button size to context density. Large for hero CTAs, small for inline actions."
        />
        <div style={{
          background: "white",
          border: "1px solid rgba(20,34,53,0.08)",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          marginBottom: "40px",
        }}>
          {sizes.map((size, i) => (
            <div
              key={size.label}
              style={{
                display: "grid",
                gridTemplateColumns: "120px repeat(3, auto) 1fr",
                gap: "16px",
                alignItems: "center",
                padding: "20px 32px",
                borderBottom: i !== sizes.length - 1 ? "1px solid rgba(20,34,53,0.06)" : "none",
              }}
            >
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-body)" }}>
                {size.label}
              </div>
              {[variants[0], variants[1], variants[2]].map((v) => (
                <HoverButton key={v.label} variant={v} padding={size.padding} fontSize={size.fontSize}>
                  {v.label}
                </HoverButton>
              ))}
              <div style={{ fontSize: "12px", color: "#9ca3af", fontFamily: "monospace" }}>
                {size.padding} · {size.fontSize}
              </div>
            </div>
          ))}
        </div>

        {/* States */}
        <SectionLabel
          label="States"
          intent="Loading, icon+text, icon-only, and destructive — all real patterns from production interfaces."
        />
        <div style={{
          background: "white",
          border: "1px solid rgba(20,34,53,0.08)",
          borderRadius: "16px",
          padding: "28px 32px",
          boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          marginBottom: "40px",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          alignItems: "center",
        }}>
          <LoadingButton />

          <HoverButton variant={variants[0]} padding="11px 20px" fontSize="14px">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
            Download
          </HoverButton>

          <HoverButton variant={variants[1]} padding="11px" fontSize="14px">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
          </HoverButton>

          <HoverButton variant={variants[3]} padding="11px 20px" fontSize="14px">
            Get started
          </HoverButton>

          <HoverButton variant={variants[4]} padding="11px 20px" fontSize="14px">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14H6L5 6" /><path d="M10 11v6M14 11v6" />
            </svg>
            Delete
          </HoverButton>
        </div>

        {/* In Context */}
        <SectionLabel
          label="In Context — Hierarchy Demo"
          intent="One Primary. One Secondary. One Ghost. The correct pattern for every confirmation flow."
        />
        <div style={{
          background: "white",
          border: "1px solid rgba(20,34,53,0.08)",
          borderRadius: "16px",
          padding: "32px",
          boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
        }}>
          <div style={{
            fontSize: "15px", fontWeight: 700, color: "#0A1A33",
            fontFamily: "var(--font-body)", marginBottom: "6px",
          }}>
            Submit Quarterly Report
          </div>
          <div style={{
            fontSize: "14px", color: "#6b7280",
            fontFamily: "var(--font-body)", marginBottom: "24px", lineHeight: 1.6,
          }}>
            Review your Q3 financial summary before submitting. This action cannot be undone.
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <HoverButton variant={variants[0]} padding="11px 22px" fontSize="14px">Submit Report</HoverButton>
            <HoverButton variant={variants[1]} padding="11px 22px" fontSize="14px">Save Draft</HoverButton>
            <HoverButton variant={variants[2]} padding="11px 22px" fontSize="14px">Cancel</HoverButton>
          </div>
          <div style={{
            marginTop: "16px", fontSize: "12px", color: "#9ca3af",
            fontFamily: "var(--font-body)", fontStyle: "italic",
          }}>
            ↑ One Primary. One Secondary. One Ghost. This is the correct hierarchy for any confirmation flow.
          </div>
        </div>

      </div>
    </section>
  );
}