"use client";

export default function ButtonsShowcase() {
  const baseButton = {
    padding: "12px 20px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 500,
    fontFamily: "var(--font-body)",
    letterSpacing: "0.01em",
    cursor: "pointer",
    transition: "all 0.2s ease",
    border: "1px solid transparent",
  } as const;

  return (
    <section
      style={{
        padding: "100px 24px",
        background: "linear-gradient(to bottom, #fcfaf6, #ffffff)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* ===== Heading ===== */}
        <div style={{ marginBottom: "64px" }}>
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              fontWeight: 600,
              marginBottom: "12px",
            }}
          >
            Actions
          </p>

          <h2
            style={{
              fontSize: "38px",
              fontWeight: 500,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              color: "#1d2b3a",
              marginBottom: "16px",
              maxWidth: "700px",
              fontFamily: "var(--font-heading)",
            }}
          >
            Button styles designed for clarity, hierarchy, and interaction.
          </h2>

          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.7,
              color: "#4a5a70",
              maxWidth: "680px",
              margin: 0,
              fontFamily: "var(--font-body)",
            }}
          >
            Buttons guide user actions across the interface, using visual weight
            and contrast to indicate priority and intent.
          </p>
        </div>

        {/* ===== Buttons Row ===== */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "48px",
          }}
        >
          {/* Primary */}
          <button
            style={{
              ...baseButton,
              background: "var(--color-accent)",
              color: "#0f1724",
              boxShadow: "0 6px 18px rgba(200, 155, 60, 0.25)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 10px 22px rgba(200, 155, 60, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(200, 155, 60, 0.25)";
            }}
          >
            Primary
          </button>

          {/* Secondary */}
          <button
            style={{
              ...baseButton,
              background: "#ffffff",
              color: "#1d2b3a",
              border: "1px solid rgba(20,34,53,0.12)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f7f4ee";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#ffffff";
            }}
          >
            Secondary
          </button>

          {/* Ghost */}
          <button
            style={{
              ...baseButton,
              background: "transparent",
              color: "#5a6b7f",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f7f4ee";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            Ghost
          </button>

          {/* Destructive */}
          <button
            style={{
              ...baseButton,
              background: "#b84040",
              color: "#ffffff",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#a23434";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#b84040";
            }}
          >
            Delete
          </button>

          {/* Disabled */}
          <button
            disabled
            style={{
              ...baseButton,
              background: "#e5e7eb",
              color: "#9ca3af",
              cursor: "not-allowed",
            }}
          >
            Disabled
          </button>
        </div>

        {/* ===== Divider ===== */}
        <div
          style={{
            height: "1px",
            background: "rgba(20,34,53,0.08)",
            marginBottom: "48px",
          }}
        />

        {/* ===== Description Grid ===== */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "32px",
          }}
        >
          <div>
            <h4
              style={{
                fontSize: "15px",
                fontWeight: 600,
                marginBottom: "8px",
                color: "#1d2b3a",
              }}
            >
              Primary
            </h4>
            <p style={{ fontSize: "15px", color: "#5a6b7f", lineHeight: 1.6 }}>
              Used for the main action on a page. High emphasis and strong visual weight.
            </p>
          </div>

          <div>
            <h4
              style={{
                fontSize: "15px",
                fontWeight: 600,
                marginBottom: "8px",
                color: "#1d2b3a",
              }}
            >
              Secondary
            </h4>
            <p style={{ fontSize: "15px", color: "#5a6b7f", lineHeight: 1.6 }}>
              Used for alternative actions that are still important but not primary.
            </p>
          </div>

          <div>
            <h4
              style={{
                fontSize: "15px",
                fontWeight: 600,
                marginBottom: "8px",
                color: "#1d2b3a",
              }}
            >
              Supporting
            </h4>
            <p style={{ fontSize: "15px", color: "#5a6b7f", lineHeight: 1.6 }}>
              Ghost and subtle actions for low-priority interactions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}