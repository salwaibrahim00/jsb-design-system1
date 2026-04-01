"use client";

export default function BadgesShowcase() {
  const badgeBase = {
    padding: "9px 16px",
    borderRadius: "999px",
    fontWeight: 600,
    fontSize: "14px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    letterSpacing: "0.01em",
    fontFamily: "var(--font-body)",
    lineHeight: 1,
    minHeight: "36px",
  } as const;

  const badges = [
    {
      label: "Default",
      style: {
        background: "#e8eef8",
        color: "#142235",
      },
    },
    {
      label: "Success",
      style: {
        background: "#dff5e8",
        color: "#2f7a51",
      },
    },
    {
      label: "Warning",
      style: {
        background: "#fff3d6",
        color: "#9a6a00",
      },
    },
    {
      label: "Destructive",
      style: {
        background: "#f8dede",
        color: "#b84040",
      },
    },
    {
      label: "Outlined",
      style: {
        background: "transparent",
        color: "var(--color-text-primary)",
        border: "1px solid rgba(20,34,53,0.14)",
      },
    },
    {
      label: "Pill",
      style: {
        background: "var(--color-accent)",
        color: "black",
      },
    },
  ];

  return (
    <section
      style={{
        padding: "96px 24px",
        background: "var(--color-surface)",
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
            Status & Labels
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
            Badge styles designed to communicate meaning quickly and clearly.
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
            These badges are used to label status, highlight categories, and add
            lightweight emphasis across the interface without overwhelming the layout.
          </p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.72)",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "24px",
            padding: "32px",
            boxShadow: "0 10px 40px rgba(16, 35, 63, 0.05)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            {badges.map((badge) => (
              <span
                key={badge.label}
                style={{
                  ...badgeBase,
                  ...badge.style,
                  boxShadow:
                    badge.label === "Pill"
                      ? "0 6px 16px rgba(200, 155, 60, 0.18)"
                      : "none",
                }}
              >
                {badge.label}
              </span>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(20,34,53,0.08)",
              paddingTop: "20px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "18px",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                  margin: "0 0 6px 0",
                  fontFamily: "var(--font-body)",
                }}
              >
                Default
              </p>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "var(--color-text-secondary)",
                  margin: 0,
                  fontFamily: "var(--font-body)",
                }}
              >
                Neutral labeling for categories, sections, or general status.
              </p>
            </div>

            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                  margin: "0 0 6px 0",
                  fontFamily: "var(--font-body)",
                }}
              >
                Semantic states
              </p>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "var(--color-text-secondary)",
                  margin: 0,
                  fontFamily: "var(--font-body)",
                }}
              >
                Success, warning, and destructive variants support fast visual feedback.
              </p>
            </div>

            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                  margin: "0 0 6px 0",
                  fontFamily: "var(--font-body)",
                }}
              >
                Emphasis
              </p>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "var(--color-text-secondary)",
                  margin: 0,
                  fontFamily: "var(--font-body)",
                }}
              >
                The accent pill variant provides stronger emphasis for featured labels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}