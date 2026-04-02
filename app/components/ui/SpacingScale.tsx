"use client";
import { useState } from "react";

const groups = [
  {
    label: "Micro",
    intent: "Used inside components. The difference between feeling cramped and feeling precise.",
    color: "#dbeafe",
    accent: "#3b82f6",
    spaces: [
      { label: "4px",  size: 4,  token: "--space-1", usage: "Icon gaps, tight inline adjustments" },
      { label: "8px",  size: 8,  token: "--space-2", usage: "Compact gaps inside small UI elements" },
      { label: "12px", size: 12, token: "--space-3", usage: "Label and helper text spacing" },
    ],
  },
  {
    label: "Component",
    intent: "Used within cards, forms, and UI blocks. Creates breathing room without breaking density.",
    color: "#dcfce7",
    accent: "#16a34a",
    spaces: [
      { label: "16px", size: 16, token: "--space-4", usage: "Default internal component padding" },
      { label: "20px", size: 20, token: "--space-5", usage: "Balanced spacing for grouped content" },
      { label: "24px", size: 24, token: "--space-6", usage: "Comfortable card and panel padding" },
      { label: "32px", size: 32, token: "--space-8", usage: "Component separation and grouping" },
    ],
  },
  {
    label: "Layout",
    intent: "Used between content groups. Controls rhythm and tells the reader where one idea ends and another begins.",
    color: "#fef9c3",
    accent: "#ca8a04",
    spaces: [
      { label: "40px", size: 40, token: "--space-10", usage: "Larger gaps between content groups" },
      { label: "48px", size: 48, token: "--space-12", usage: "Generous spacing before subsections" },
      { label: "64px", size: 64, token: "--space-16", usage: "Major separation between related sections" },
    ],
  },
  {
    label: "Section",
    intent: "Used between page sections. Creates the luxury of whitespace — signals premium, unhurried design.",
    color: "#fce7f3",
    accent: "#be185d",
    spaces: [
      { label: "80px", size: 80, token: "--space-20", usage: "Primary section rhythm across pages" },
      { label: "96px", size: 96, token: "--space-24", usage: "Large-scale breathing room for hero layouts" },
    ],
  },
];

// ✅ useState hover instead of DOM manipulation
function SpaceRow({
  space,
  group,
  isLast,
}: {
  space: { label: string; size: number; token: string; usage: string };
  group: typeof groups[0];
  isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "80px 220px 1fr 140px",
        gap: "24px",
        alignItems: "center",
        padding: "20px 28px",
        borderBottom: isLast ? "none" : "1px solid rgba(20,34,53,0.06)",
        background: hovered ? "#fafafa" : "transparent",
        transition: "background 0.15s",
      }}
    >
      {/* Size label */}
      <div style={{
        fontFamily: "monospace",
        fontSize: "14px",
        fontWeight: 700,
        color: "#0A1A33",
      }}>
        {space.label}
      </div>

      {/* Visual — gap between two blocks */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{
          width: "28px", height: "28px", borderRadius: "6px",
          background: group.accent, opacity: 0.3, flexShrink: 0,
        }} />
        <div style={{
          width: `${Math.min(space.size * 2, 100)}px`,
          height: "28px",
          background: group.color,
          borderTop: `1px dashed ${group.accent}`,
          borderBottom: `1px dashed ${group.accent}`,
          flexShrink: 0,
          position: "relative",
        }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderLeft: `2px solid ${group.accent}` }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, borderRight: `2px solid ${group.accent}` }} />
        </div>
        <div style={{
          width: "28px", height: "28px", borderRadius: "6px",
          background: group.accent, opacity: 0.3, flexShrink: 0,
        }} />
      </div>

      {/* Usage */}
      <div style={{
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        lineHeight: 1.6,
        color: "#6b7280",
      }}>
        {space.usage}
      </div>

      {/* Token */}
      <div style={{
        fontFamily: "monospace",
        fontSize: "11px",
        background: group.color,
        color: group.accent,
        borderRadius: "6px",
        padding: "4px 10px",
        textAlign: "center",
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}>
        {space.token}
      </div>
    </div>
  );
}

export default function SpacingScale() {
  return (
    <section style={{ padding: "96px 24px", background: "#faf8f3" }}>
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
            Spacing System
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
            Space is not emptiness — it's intention.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            Every spacing token has a job. Micro spacing controls precision.
            Component spacing creates comfort. Layout spacing builds rhythm.
            Section spacing signals importance.
          </p>
        </div>

        {/* Groups */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {groups.map((group) => (
            <div key={group.label}>

              {/* Group header */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "12px",
                padding: "0 4px",
              }}>
                <div style={{
                  width: "10px", height: "10px",
                  borderRadius: "50%",
                  background: group.accent,
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#0A1A33",
                  fontFamily: "var(--font-body)",
                  marginRight: "8px",
                }}>
                  {group.label}
                </span>
                <span style={{
                  fontSize: "13px",
                  color: "#6b7280",
                  fontFamily: "var(--font-body)",
                  fontStyle: "italic",
                }}>
                  {group.intent}
                </span>
              </div>

              {/* Rows */}
              <div style={{
                background: "white",
                border: "1px solid rgba(20,34,53,0.08)",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
              }}>
                {group.spaces.map((space, i) => (
                  <SpaceRow
                    key={space.token}
                    space={space}
                    group={group}
                    isLast={i === group.spaces.length - 1}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}