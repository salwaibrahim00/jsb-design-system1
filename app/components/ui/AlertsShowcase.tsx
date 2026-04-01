"use client";

export default function AlertsShowcase() {
  const alerts = [
    {
      title: "Info",
      message: "This is an informational message for the user.",
      accent: "#3b82f6",
      background: "#f4f8ff",
    },
    {
      title: "Success",
      message: "Your request was submitted successfully.",
      accent: "#2f7a51",
      background: "#eef9f2",
    },
    {
      title: "Warning",
      message: "Please review the form before continuing.",
      accent: "#c27c00",
      background: "#fff8eb",
    },
    {
      title: "Error",
      message: "Something went wrong. Please try again.",
      accent: "#b84040",
      background: "#fdeeee",
    },
  ];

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
            Feedback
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
            Alerts designed to communicate feedback clearly and calmly.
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
            These alert styles provide feedback across the interface, helping users
            understand system status, actions, and important updates.
          </p>
        </div>

        {/* ===== Alerts ===== */}
        <div style={{ display: "grid", gap: "20px" }}>
          {alerts.map((alert) => (
            <div
              key={alert.title}
              style={{
                display: "flex",
                gap: "16px",
                alignItems: "flex-start",
                background: alert.background,
                borderRadius: "14px",
                padding: "18px 20px",
                border: "1px solid rgba(20,34,53,0.08)",
                boxShadow: "0 4px 14px rgba(0,0,0,0.04)",
              }}
            >
              {/* Accent line */}
              <div
                style={{
                  width: "4px",
                  borderRadius: "4px",
                  background: alert.accent,
                  marginTop: "4px",
                }}
              />

              {/* Content */}
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    marginBottom: "4px",
                    color: "#1d2b3a",
                  }}
                >
                  {alert.title}
                </div>

                <p
                  style={{
                    margin: 0,
                    fontSize: "15px",
                    lineHeight: 1.6,
                    color: "#5a6b7f",
                  }}
                >
                  {alert.message}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ===== Divider ===== */}
        <div
          style={{
            height: "1px",
            background: "rgba(20,34,53,0.08)",
            margin: "48px 0",
          }}
        />

        {/* ===== Explanation ===== */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "32px",
          }}
        >
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>
              Informational
            </h4>
            <p style={{ fontSize: "15px", color: "#5a6b7f", lineHeight: 1.6 }}>
              Used to provide helpful, neutral system messages.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>
              Success & Errors
            </h4>
            <p style={{ fontSize: "15px", color: "#5a6b7f", lineHeight: 1.6 }}>
              Communicate outcomes clearly after user actions.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>
              Warnings
            </h4>
            <p style={{ fontSize: "15px", color: "#5a6b7f", lineHeight: 1.6 }}>
              Highlight issues that require attention before continuing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}