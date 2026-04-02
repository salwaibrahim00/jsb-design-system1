"use client";
import { useState } from "react";

function StatCard({
  stat,
  label,
  sub,
  accent,
}: {
  stat?: string;
  label: string;
  sub: string;
  accent?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? "rgba(242,201,76,0.3)" : "rgba(255,255,255,0.07)"}`,
        borderRadius: "14px",
        padding: "22px 24px",
        background: hovered ? "rgba(242,201,76,0.04)" : "rgba(255,255,255,0.03)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition: "all 0.2s ease",
        cursor: "default",
      }}
    >
      {stat && (
        <div style={{
          fontFamily: "var(--font-heading)",
          fontSize: "36px",
          fontWeight: 700,
          color: "#F2C94C",
          lineHeight: 1,
          marginBottom: "6px",
          letterSpacing: "-0.03em",
        }}>
          {stat}
        </div>
      )}
      <div style={{
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        fontWeight: 700,
        color: "#e8eaef",
        marginBottom: "6px",
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "var(--font-body)",
        fontSize: "13px",
        color: "#6b7280",
        lineHeight: 1.65,
      }}>
        {sub}
      </div>
    </div>
  );
}

function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#F2C94C",
        color: "#0A1A33",
        border: "none",
        borderRadius: "10px",
        padding: "15px 28px",
        fontWeight: 700,
        fontSize: "15px",
        fontFamily: "var(--font-body)",
        cursor: "pointer",
        boxShadow: hovered
          ? "0 10px 28px rgba(242,201,76,0.4)"
          : "0 4px 14px rgba(242,201,76,0.25)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        transition: "all 0.2s ease",
        letterSpacing: "0.01em",
      }}
    >
      {children}
    </button>
  );
}

function GhostButton({ children }: { children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.07)" : "transparent",
        color: "#e8eaef",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: "10px",
        padding: "15px 28px",
        fontWeight: 600,
        fontSize: "15px",
        fontFamily: "var(--font-body)",
        cursor: "pointer",
        transition: "all 0.2s ease",
        letterSpacing: "0.01em",
      }}
    >
      {children}
    </button>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        padding: "120px 24px",
        background: "linear-gradient(135deg, #060d18 0%, #0A1A33 60%, #0d1f3a 100%)",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative glow */}
      <div style={{
        position: "absolute",
        top: "-120px",
        left: "-80px",
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(242,201,76,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "-100px",
        right: "10%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: "1120px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1.2fr 0.9fr",
        gap: "72px",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
      }}>

        {/* LEFT */}
        <div>
          {/* Eyebrow */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(242,201,76,0.1)",
            border: "1px solid rgba(242,201,76,0.2)",
            borderRadius: "999px",
            padding: "6px 14px 6px 8px",
            marginBottom: "28px",
          }}>
            <div style={{
              width: "22px", height: "22px", borderRadius: "50%",
              background: "#F2C94C",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#0A1A33" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              fontWeight: 700,
              color: "#F2C94C",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}>
              JSB Business Solutions Group
            </span>
          </div>

          {/* H1 */}
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(40px, 5vw, 64px)",
            lineHeight: 1.1,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#ffffff",
            margin: "0 0 24px 0",
            maxWidth: "680px",
          }}>
            Strategic guidance for entrepreneurs making{" "}
            <span style={{ color: "#F2C94C" }}>serious decisions.</span>
          </h1>

          {/* Body */}
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "19px",
            lineHeight: 1.75,
            color: "#9ca3af",
            maxWidth: "580px",
            margin: "0 0 40px 0",
          }}>
            We help business owners strengthen operations, improve financial
            readiness, and build sustainable growth strategies backed by
            real experience.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "48px" }}>
            <PrimaryButton>Schedule a Free Strategy Call</PrimaryButton>
            <GhostButton>View Services</GhostButton>
          </div>

          {/* Trust bar */}
          <div style={{
            display: "flex",
            gap: "28px",
            flexWrap: "wrap",
            paddingTop: "32px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}>
            {[
              { icon: "🏙️", text: "Detroit-based" },
              { icon: "📊", text: "40+ years experience" },
              { icon: "🤝", text: "Advisor-led" },
            ].map((item) => (
              <div key={item.text} style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "#6b7280",
              }}>
                <span style={{ fontSize: "16px" }}>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "grid", gap: "14px" }}>
          {/* Top label */}
          <div style={{
            fontSize: "11px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#4b5563",
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            paddingLeft: "2px",
          }}>
            Why JSB
          </div>

          <StatCard
            stat="40+"
            label="Years of Combined Experience"
            sub="Leadership across operations, finance, HR, legal, and long-term growth strategy."
          />
          <StatCard
            label="Detroit-Based, Advisor-Led"
            sub="A consulting partner built for serious business owners who need practical decisions — not vague advice."
          />
          <StatCard
            label="Core Services"
            sub="Operations consulting · Financial readiness · Growth planning · Business advisory"
          />

          {/* CTA nudge */}
          <div style={{
            background: "rgba(242,201,76,0.08)",
            border: "1px solid rgba(242,201,76,0.18)",
            borderRadius: "14px",
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}>
            <div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 700, color: "#F2C94C", marginBottom: "2px" }}>
                Free 30-min strategy call
              </div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "12px", color: "#6b7280" }}>
                No commitment. Just clarity.
              </div>
            </div>
            <div style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "#F2C94C",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A1A33" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}