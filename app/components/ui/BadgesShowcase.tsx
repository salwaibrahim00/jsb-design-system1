"use client";
import { useState } from "react";

const badges = [
  {
    label: "Default",
    style: { background: "#e8eef8", color: "#142235" },
    intent: "Neutral labeling. Used for categories, filters, and general classification without implying urgency.",
    example: "Industry",
    dot: "#93c5fd",
  },
  {
    label: "Success",
    style: { background: "#dff5e8", color: "#2f7a51" },
    intent: "Positive confirmation. Signals completion, approval, or healthy status. Triggers relief in the reader.",
    example: "Active",
    dot: "#4ade80",
  },
  {
    label: "Warning",
    style: { background: "#fff3d6", color: "#9a6a00" },
    intent: "Soft urgency. Draws attention without alarm. Used for pending states or items needing review.",
    example: "Pending",
    dot: "#fbbf24",
  },
  {
    label: "Destructive",
    style: { background: "#f8dede", color: "#b84040" },
    intent: "Clear danger signal. Reserved for errors, rejections, or irreversible states. Use sparingly.",
    example: "Expired",
    dot: "#f87171",
  },
  {
    label: "Outlined",
    style: { background: "transparent", color: "#374151", border: "1.5px solid rgba(20,34,53,0.18)" },
    intent: "Minimal presence. Useful when color would compete with surrounding content.",
    example: "Optional",
    dot: "#d1d5db",
  },
  {
    label: "Accent",
    style: { background: "#F2C94C", color: "#0A1A33", boxShadow: "0 4px 12px rgba(242,201,76,0.3)" },
    intent: "Brand emphasis. Reserved for featured, promoted, or highest-priority labels. Use once per view.",
    example: "Featured",
    dot: "#0A1A33",
  },
];

const sizes = [
  { label: "Small",   padding: "4px 10px",  fontSize: "11px", minHeight: "24px" },
  { label: "Default", padding: "7px 14px",  fontSize: "13px", minHeight: "32px" },
  { label: "Large",   padding: "10px 18px", fontSize: "15px", minHeight: "40px" },
];

const badgeBase = {
  borderRadius: "999px",
  fontWeight: 600,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  letterSpacing: "0.01em",
  fontFamily: "var(--font-body)",
  lineHeight: 1,
} as const;

function Dot({ color }: { color: string }) {
  return (
    <span style={{
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: color,
      marginRight: "6px",
      display: "inline-block",
      flexShrink: 0,
    }} />
  );
}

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

function BadgeCard({ badge }: { badge: typeof badges[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        border: "1px solid rgba(20,34,53,0.08)",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: hovered
          ? "0 8px 32px rgba(16,35,63,0.10)"
          : "0 2px 12px rgba(16,35,63,0.04)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition: "box-shadow 0.2s ease, transform 0.2s ease",
      }}
    >
      {/* Live badge preview */}
      <div style={{ marginBottom: "16px" }}>
        <span style={{
          ...badgeBase,
          ...badge.style,
          padding: "7px 14px",
          fontSize: "13px",
          minHeight: "32px",
        }}>
          <Dot color={badge.dot} />
          {badge.example}
        </span>
      </div>

      {/* Label */}
      <div style={{
        fontSize: "13px",
        fontWeight: 700,
        color: "#0A1A33",
        fontFamily: "var(--font-body)",
        marginBottom: "6px",
      }}>
        {badge.label}
      </div>

      {/* Intent */}
      <div style={{
        fontSize: "13px",
        lineHeight: 1.7,
        color: "#6b7280",
        fontFamily: "var(--font-body)",
      }}>
        {badge.intent}
      </div>
    </div>
  );
}

export default function BadgesShowcase() {
  return (
    <section style={{ padding: "96px 24px", background: "var(--color-surface)" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "64px" }}>
          <p style={{
            fontSize: "11px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--color-accent)", // ✅ accessible contrast vs raw #F2C94C
            fontWeight: 700,
            margin: "0 0 14px 0",
            fontFamily: "var(--font-body)",
          }}>
            Status & Labels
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
            Badges communicate status before the reader reads a word.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            Color carries meaning before text is processed. Every badge variant
            is chosen to trigger the right psychological response — calm,
            attention, urgency, or trust.
          </p>
        </div>

        {/* Semantic Variants */}
        <SectionLabel
          label="Semantic Variants"
          intent="Each color has a psychological job. Never use them interchangeably."
        />
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
          marginBottom: "48px",
        }}>
          {badges.map((badge) => (
            <BadgeCard key={badge.label} badge={badge} />
          ))}
        </div>

        {/* Sizes */}
        <SectionLabel
          label="Sizes"
          intent="Match badge size to the density of the surrounding content."
        />
        <div style={{
          background: "white",
          border: "1px solid rgba(20,34,53,0.08)",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          marginBottom: "48px",
        }}>
          {sizes.map((size, i) => (
            <div
              key={size.label}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr 1fr 1fr",
                gap: "24px",
                alignItems: "center",
                padding: "20px 28px",
                borderBottom: i !== sizes.length - 1
                  ? "1px solid rgba(20,34,53,0.06)"
                  : "none",
              }}
            >
              <div style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "#0A1A33",
                fontFamily: "var(--font-body)",
              }}>
                {size.label}
              </div>
              {["Default", "Success", "Accent"].map((variant) => {
                const b = badges.find((x) => x.label === variant)!;
                return (
                  <div key={variant}>
                    <span style={{
                      ...badgeBase,
                      ...b.style,
                      padding: size.padding,
                      fontSize: size.fontSize,
                      minHeight: size.minHeight,
                    }}>
                      {b.example}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* In Context */}
        <SectionLabel
          label="In Context"
          intent="Badges earn meaning in context. Here they communicate document type and status at a glance."
        />
        <div style={{
          background: "white",
          border: "1px solid rgba(20,34,53,0.08)",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
        }}>
          {[
            { name: "Q3 Financial Review",   type: "Report",       status: "Active",   statusStyle: badges[1].style, dot: badges[1].dot },
            { name: "Compliance Audit 2024", type: "Audit",        status: "Pending",  statusStyle: badges[2].style, dot: badges[2].dot },
            { name: "Board Strategy Deck",   type: "Presentation", status: "Featured", statusStyle: badges[5].style, dot: badges[5].dot },
            { name: "Legacy Contract Review",type: "Legal",        status: "Expired",  statusStyle: badges[3].style, dot: badges[3].dot },
          ].map((row, i, arr) => {
            const [hovered, setHovered] = useState(false);
            return (
              <div
                key={row.name}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 130px 130px",
                  gap: "16px",
                  alignItems: "center",
                  padding: "18px 28px",
                  borderBottom: i !== arr.length - 1
                    ? "1px solid rgba(20,34,53,0.06)"
                    : "none",
                  background: hovered ? "#fafafa" : "transparent",
                  transition: "background 0.15s",
                }}
              >
                <div style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#0A1A33",
                  fontFamily: "var(--font-body)",
                }}>
                  {row.name}
                </div>
                <span style={{
                  ...badgeBase,
                  ...badges[0].style,
                  padding: "5px 12px",
                  fontSize: "12px",
                  width: "fit-content",
                }}>
                  {row.type}
                </span>
                <span style={{
                  ...badgeBase,
                  ...row.statusStyle,
                  padding: "5px 12px",
                  fontSize: "12px",
                  width: "fit-content",
                }}>
                  <Dot color={row.dot} />
                  {row.status}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}