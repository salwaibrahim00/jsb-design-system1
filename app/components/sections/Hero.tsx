"use client";
import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        padding: "120px 24px",
        background: "radial-gradient(circle at 40% 20%, #0b0b10 0%, #000 100%)",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: "64px",
          alignItems: "center",
        }}
      >
        {/* === LEFT PANEL === */}
        <div>
          <p
            style={{
              color: "#dcb257",
              letterSpacing: "2px",
              fontSize: "14px",
              marginBottom: "20px",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            JSB Business Solutions Group
          </p>

          <h1
            style={{
              fontSize: "64px",
              lineHeight: 1.15,
              margin: "0 0 32px 0",
              maxWidth: "760px",
              color: "#e8eaef",
              fontWeight: 700,
            }}
          >
            Strategic guidance for entrepreneurs making serious
            <br /> business decisions.
          </h1>

          <p
            style={{
              fontSize: "20px",
              lineHeight: 1.65,
              color: "#c4c7cc",
              maxWidth: "700px",
              marginBottom: "40px",
            }}
          >
            We help business owners strengthen operations, improve financial
            readiness, and build sustainable growth strategies backed by real
            experience.
          </p>

          <div
            style={{
              display: "flex",
              gap: "18px",
              flexWrap: "wrap",
              marginBottom: "32px",
            }}
          >
            <button
              style={{
                background:
                  "linear-gradient(180deg, #dcb257 0%, #c89b3c 100%)",
                color: "#0f1724",
                border: "none",
                borderRadius: "10px",
                padding: "16px 28px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                transition:
                  "transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 16px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 8px rgba(0,0,0,0.2)";
              }}
            >
              Schedule a Free Strategy Call
            </button>

            <button
              style={{
                background: "transparent",
                color: "#e8eaef",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "10px",
                padding: "16px 28px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              View Services
            </button>
          </div>

          <p
            style={{
              color: "#9ca3af",
              fontSize: "15px",
              margin: 0,
            }}
          >
            Trusted by entrepreneurs across multiple industries with 40+ years
            of combined leadership experience.
          </p>
        </div>

        {/* === RIGHT PANEL === */}
        <div
          style={{
            background: "rgba(17,17,17,0.8)",
            border: "1px solid rgba(255,255,255,0.05)",
            borderRadius: "20px",
            padding: "36px",
            display: "grid",
            gap: "20px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
          }}
        >
          {[
            {
              title: "40+",
              subtitle: "Years of combined experience",
              text: "Leadership across operations, finance, HR, legal, and long‑term growth strategy.",
            },
            {
              subtitle: "Detroit‑based, advisor‑led",
              text: "A consulting partner built for serious business owners who need practical decisions, not vague advice.",
            },
            {
              subtitle: "Core focus",
              text: "Operations consulting • Financial readiness • Growth planning • Business advisory",
            },
          ].map((card, i) => (
            <div
              key={i}
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                padding: "22px",
                background: "#111",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 10px 20px rgba(0,0,0,0.35)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {card.title && (
                <div
                  style={{
                    color: "#dcb257",
                    fontSize: "32px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  {card.title}
                </div>
              )}
              <div style={{ fontWeight: 600, marginBottom: "6px" }}>
                {card.subtitle}
              </div>
              <div style={{ color: "#9ca3af", lineHeight: 1.6 }}>{card.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
