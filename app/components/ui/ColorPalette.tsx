"use client";
import React from "react";

export default function ColorPalette() {
  const colors = [
    {
      label: "Background",
      token: "--color-background",
      value: "#f7f4ee",
      swatchText: "#142235",
    },
    {
      label: "Surface",
      token: "--color-surface",
      value: "#ffffff",
      swatchText: "#142235",
    },
    {
      label: "Primary Text",
      token: "--color-text-primary",
      value: "#142235",
      swatchText: "#ffffff",
    },
    {
      label: "Secondary Text",
      token: "--color-text-secondary",
      value: "#31445e",
      swatchText: "#ffffff",
    },
    {
      label: "Accent",
      token: "--color-accent",
      value: "#c89b3c",
      swatchText: "#0f1724",
    },
    {
      label: "Border",
      token: "--color-border",
      value: "#d8d0c2",
      swatchText: "#142235",
    },
  ];

  return (
    <section
      id="colors"
      style={{
        padding: "96px 24px",
        background: "var(--color-surface-elevated)",
        color: "var(--color-text-primary)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div style={{ marginBottom: "48px" }}>
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              fontWeight: 700,
              margin: "0 0 14px 0",
              fontFamily: "var(--font-body)",
            }}
          >
            Color System
          </p>

          <h2
            style={{
              fontSize: "42px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontWeight: 600,
              margin: "0 0 16px 0",
              maxWidth: "760px",
              fontFamily: "var(--font-heading)",
              color: "var(--color-text-primary)",
            }}
          >
            A refined color system designed for clarity and consistency.
          </h2>

          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.75,
              color: "var(--color-text-secondary)",
              maxWidth: "720px",
              margin: 0,
              fontFamily: "var(--font-body)",
            }}
          >
            These color tokens define the visual foundation of the JSB interface,
            ensuring consistent backgrounds, surfaces, text hierarchy, and accent
            usage across all components.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "28px",
          }}
        >
          {colors.map((color) => (
            <div
              key={color.label}
              style={{
                background: "var(--color-surface)",
                border: "1px solid rgba(20,34,53,0.08)",
                borderRadius: "18px",
                boxShadow: "0 6px 20px rgba(16, 35, 63, 0.05)",
                padding: "18px",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 24px rgba(16, 35, 63, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(16, 35, 63, 0.05)";
              }}
            >
              <div
                style={{
                  background: color.value,
                  color: color.swatchText,
                  borderRadius: "12px",
                  border: "1px solid rgba(20,34,53,0.08)",
                  height: "96px",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "12px",
                  fontSize: "12px",
                  fontWeight: 600,
                  fontFamily: "var(--font-body)",
                }}
              >
                {color.value}
              </div>

              <p
                style={{
                  fontWeight: 600,
                  margin: "0 0 6px 0",
                  color: "var(--color-text-primary)",
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                }}
              >
                {color.label}
              </p>

              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-muted)",
                  fontFamily: "var(--font-body)",
                  margin: "0 0 6px 0",
                }}
              >
                {color.token}
              </p>

              <p
                style={{
                  fontSize: "12px",
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                  margin: 0,
                }}
              >
                {color.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}