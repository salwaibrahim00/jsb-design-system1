"use client";

const spaces = [
  { label: "4px", size: 4, usage: "Tight icon spacing and micro-adjustments" },
  { label: "8px", size: 8, usage: "Compact gaps inside small UI elements" },
  { label: "12px", size: 12, usage: "Small label and helper text spacing" },
  { label: "16px", size: 16, usage: "Default spacing inside compact components" },
  { label: "20px", size: 20, usage: "Balanced spacing for grouped content" },
  { label: "24px", size: 24, usage: "Comfortable internal card padding" },
  { label: "32px", size: 32, usage: "Section grouping and component separation" },
  { label: "40px", size: 40, usage: "Larger layout spacing between content groups" },
  { label: "48px", size: 48, usage: "Generous spacing before new subsections" },
  { label: "64px", size: 64, usage: "Major separation between related sections" },
  { label: "80px", size: 80, usage: "Primary section rhythm across the page" },
  { label: "96px", size: 96, usage: "Large-scale breathing room for premium layouts" },
];

export default function SpacingScale() {
  return (
    <section
      style={{
        padding: "96px 24px",
        background: "var(--color-background)",
        color: "var(--color-text-primary)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
            Spacing System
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
            A spacing scale designed to create rhythm, balance, and clarity.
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
            These spacing tokens establish a consistent layout rhythm across the
            JSB design system, from tight interface details to generous section
            spacing.
          </p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.72)",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 10px 40px rgba(16, 35, 63, 0.05)",
            backdropFilter: "blur(8px)",
          }}
        >
          {spaces.map((space, index) => (
            <div
              key={space.label}
              style={{
                display: "grid",
                gridTemplateColumns: "140px 1fr 320px",
                gap: "28px",
                alignItems: "center",
                padding: "28px 32px",
                borderBottom:
                  index !== spaces.length - 1
                    ? "1px solid rgba(20,34,53,0.08)"
                    : "none",
                background:
                  index % 2 === 0
                    ? "var(--color-surface-elevated)"
                    : "var(--color-surface)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                }}
              >
                {space.label}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  minHeight: "24px",
                }}
              >
                <div
                  style={{
                    width: `${space.size}px`,
                    height: "18px",
                    background: "var(--color-accent)",
                    borderRadius: "999px",
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
                  }}
                />
              </div>

              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "var(--color-text-secondary)",
                }}
              >
                {space.usage}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}