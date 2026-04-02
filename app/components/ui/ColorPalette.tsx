"use client";
import { useState } from "react";

const colorGroups = [
  {
    group: "Backgrounds",
    intent: "Layered surfaces create depth without shadow. Each step signals a different level of elevation.",
    colors: [
      { label: "Background",       token: "--color-background",       value: "#f7f4ee", textColor: "#142235", intent: "Page-level canvas. Warm off-white reduces eye strain over long sessions." },
      { label: "Surface",          token: "--color-surface",          value: "#ffffff", textColor: "#142235", intent: "Component surface. Pure white creates contrast against the warm background." },
      { label: "Surface Elevated", token: "--color-surface-elevated", value: "#fcfaf6", textColor: "#142235", intent: "Subtle lift for cards and panels sitting above the base surface." },
    ],
  },
  {
    group: "Text",
    intent: "Three levels of text hierarchy guide the eye from headline to support copy without extra styling.",
    colors: [
      { label: "Primary Text",   token: "--color-text-primary",   value: "#142235", textColor: "#ffffff", intent: "Headlines and key labels. Dark navy signals authority and is easier to read than pure black." },
      { label: "Secondary Text", token: "--color-text-secondary", value: "#31445e", textColor: "#ffffff", intent: "Body copy. Slightly lighter — readable without competing with primary text." },
      { label: "Muted Text",     token: "--color-text-muted",     value: "#6c7a8c", textColor: "#ffffff", intent: "Captions, placeholders, and helper text. Recedes intentionally." },
    ],
  },
  {
    group: "Brand",
    intent: "The accent color is used sparingly — reserved for the most important actions and highlights on each view.",
    colors: [
      { label: "Accent",       token: "--color-accent",       value: "#c89b3c", textColor: "#0f1724", intent: "Primary brand color. Gold signals premium and draws the eye without alarm." },
      { label: "Accent Hover", token: "--color-accent-hover", value: "#af842d", textColor: "#0f1724", intent: "Darker on hover — confirms interactivity and maintains contrast." },
      { label: "Border",       token: "--color-border",       value: "#d8d0c2", textColor: "#142235", intent: "Structural lines. Warm grey keeps borders from feeling cold or harsh." },
    ],
  },
  {
    group: "Semantic",
    intent: "Semantic colors communicate system state. Color alone is never enough — always pair with an icon or label.",
    colors: [
      { label: "Success",     token: "--color-success",     value: "#2f7a51", textColor: "#ffffff", intent: "Completion and approval. Green triggers relief — use only for genuinely positive outcomes." },
      { label: "Warning",     token: "--color-warning",     value: "#c27c00", textColor: "#ffffff", intent: "Caution without alarm. Amber draws attention but doesn't block the user." },
      { label: "Destructive", token: "--color-destructive", value: "#b84040", textColor: "#ffffff", intent: "Danger and irreversible actions. Red is the strongest signal — use it sparingly." },
      { label: "Info",        token: "--color-info",        value: "#3b82f6", textColor: "#ffffff", intent: "Neutral system messages. Blue communicates awareness without urgency." },
    ],
  },
];

function ColorSwatch({ color }: { color: { label: string; token: string; value: string; textColor: string; intent: string } }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "white",
        border: "1px solid rgba(20,34,53,0.08)",
        borderRadius: "16px",
        padding: "16px",
        boxShadow: hovered
          ? "0 8px 24px rgba(16,35,63,0.10)"
          : "0 2px 12px rgba(16,35,63,0.04)",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.2s ease",
      }}
    >
      {/* Swatch */}
      <div style={{
        background: color.value,
        color: color.textColor,
        borderRadius: "10px",
        border: "1px solid rgba(20,34,53,0.08)",
        height: "80px",
        marginBottom: "14px",
        display: "flex",
        alignItems: "flex-end",
        padding: "10px 12px",
        fontSize: "11px",
        fontWeight: 700,
        fontFamily: "monospace",
        letterSpacing: "0.04em",
      }}>
        {color.value}
      </div>

      {/* Label */}
      <div style={{
        fontWeight: 700,
        color: "#0A1A33",
        fontFamily: "var(--font-body)",
        fontSize: "13px",
        marginBottom: "4px",
      }}>
        {color.label}
      </div>

      {/* Token */}
      <div style={{
        fontSize: "11px",
        color: "#9ca3af",
        fontFamily: "monospace",
        marginBottom: "8px",
        letterSpacing: "0.02em",
      }}>
        {color.token}
      </div>

      {/* Intent */}
      <div style={{
        fontSize: "12px",
        color: "#6b7280",
        fontFamily: "var(--font-body)",
        lineHeight: 1.6,
      }}>
        {color.intent}
      </div>
    </div>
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

export default function ColorPalette() {
  return (
    <section style={{
      padding: "96px 24px",
      background: "var(--color-surface-elevated)",
    }}>
      {/* ✅ maxWidth fixed to 960px */}
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "64px" }}>
          <p style={{
            fontSize: "11px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--color-accent)",
            fontWeight: 700,
            margin: "0 0 14px 0",
            fontFamily: "var(--font-body)",
          }}>
            Color System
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
            Color is the first thing felt and the last thing noticed.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            Every token has a psychological job. Backgrounds layer depth.
            Text creates hierarchy. The accent directs attention.
            Semantic colors communicate state before a word is read.
          </p>
        </div>

        {/* Color groups */}
        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {colorGroups.map((group) => (
            <div key={group.group}>
              <SectionLabel label={group.group} intent={group.intent} />
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "16px",
              }}>
                {group.colors.map((color) => (
                  <ColorSwatch key={color.token} color={color} />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}