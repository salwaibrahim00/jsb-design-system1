"use client";

export default function TableShowcase() {
  const rows = [
    {
      service: "Financial Readiness",
      audience: "Small Businesses",
      focus: "Capital preparation and planning",
    },
    {
      service: "Operations Consulting",
      audience: "Entrepreneurs",
      focus: "Efficiency and systems improvement",
    },
    {
      service: "HR Consulting",
      audience: "Growing Teams",
      focus: "Team structure and policies",
    },
    {
      service: "Growth Strategy",
      audience: "Founders",
      focus: "Long-term expansion planning",
    },
  ];

  return (
    <section
      style={{
        padding: "100px 24px",
        background: "linear-gradient(to bottom, #fcfaf6, #ffffff)",
        color: "var(--color-text-primary)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ marginBottom: "64px" }}>
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              fontWeight: 600,
              marginBottom: "12px",
              fontFamily: "var(--font-body)",
            }}
          >
            Data Display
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
            Table styles built for structure, comparison, and readability.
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
            Tables help organize service information clearly, allowing readers to
            compare offerings, audiences, and focus areas at a glance.
          </p>
        </div>

        <div
          style={{
            overflowX: "auto",
            background: "rgba(255,255,255,0.78)",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "24px",
            boxShadow: "0 10px 40px rgba(16, 35, 63, 0.05)",
            backdropFilter: "blur(8px)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "760px",
              fontFamily: "var(--font-body)",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f8f4ec",
                }}
              >
                <th
                  style={{
                    textAlign: "left",
                    padding: "20px 24px",
                    borderBottom: "1px solid rgba(20,34,53,0.08)",
                    fontSize: "13px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    color: "#5a6b7f",
                  }}
                >
                  Service
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "20px 24px",
                    borderBottom: "1px solid rgba(20,34,53,0.08)",
                    fontSize: "13px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    color: "#5a6b7f",
                  }}
                >
                  Audience
                </th>
                <th
                  style={{
                    textAlign: "left",
                    padding: "20px 24px",
                    borderBottom: "1px solid rgba(20,34,53,0.08)",
                    fontSize: "13px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    color: "#5a6b7f",
                  }}
                >
                  Focus
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={row.service}
                  style={{
                    background: index % 2 === 0 ? "var(--color-surface)" : "#fcfaf6",
                  }}
                >
                  <td
                    style={{
                      padding: "22px 24px",
                      borderBottom:
                        index !== rows.length - 1
                          ? "1px solid rgba(20,34,53,0.08)"
                          : "none",
                      fontSize: "15px",
                      fontWeight: 600,
                      color: "#1d2b3a",
                    }}
                  >
                    {row.service}
                  </td>
                  <td
                    style={{
                      padding: "22px 24px",
                      borderBottom:
                        index !== rows.length - 1
                          ? "1px solid rgba(20,34,53,0.08)"
                          : "none",
                      fontSize: "15px",
                      color: "#4a5a70",
                    }}
                  >
                    {row.audience}
                  </td>
                  <td
                    style={{
                      padding: "22px 24px",
                      borderBottom:
                        index !== rows.length - 1
                          ? "1px solid rgba(20,34,53,0.08)"
                          : "none",
                      fontSize: "15px",
                      color: "#4a5a70",
                      lineHeight: 1.6,
                    }}
                  >
                    {row.focus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          style={{
            marginTop: "32px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "28px",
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
              Clear hierarchy
            </h4>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.6,
                color: "#5a6b7f",
                margin: 0,
              }}
            >
              Headers use smaller uppercase labels to separate structure from content.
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
              Row readability
            </h4>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.6,
                color: "#5a6b7f",
                margin: 0,
              }}
            >
              Alternating backgrounds create subtle rhythm without overwhelming the layout.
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
              Responsive structure
            </h4>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.6,
                color: "#5a6b7f",
                margin: 0,
              }}
            >
              Horizontal scrolling preserves readability on smaller screens.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}