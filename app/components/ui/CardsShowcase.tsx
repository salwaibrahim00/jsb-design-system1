"use client";
import { useState } from "react";

function CardSection({ label, intent, children }: { label: string; intent: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "56px" }}>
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
        <div style={{ fontSize: "13px", color: "#6b7280", fontFamily: "var(--font-body)", fontStyle: "italic" }}>
          {intent}
        </div>
      </div>
      {children}
    </div>
  );
}

function HoverCard({ children, lift, dark, accent }: { children: React.ReactNode; lift?: boolean; dark?: boolean; accent?: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        background: dark ? "#0A1A33" : "white",
        border: dark ? "none" : `1px solid ${hovered && accent ? accent + "40" : "rgba(20,34,53,0.08)"}`,
        borderRadius: "16px",
        padding: "28px",
        boxShadow: hovered
          ? lift ? "0 16px 40px rgba(16,35,63,0.14)" : "0 8px 24px rgba(16,35,63,0.09)"
          : "0 2px 12px rgba(16,35,63,0.04)",
        transform: hovered && lift ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.2s ease",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </div>
  );
}

// ✅ useState hover instead of DOM manipulation
function LearnMoreLink({ accent }: { accent: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href="#"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "13px",
        fontWeight: 700,
        color: hovered ? accent : "#0A1A33",
        textDecoration: "none",
        fontFamily: "var(--font-body)",
        transition: "color 0.15s",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      Learn more
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  );
}

function BarChartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export default function CardsShowcase() {
  return (
    <section style={{ padding: "96px 24px", background: "var(--color-surface)" }}>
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
            Cards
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
            Cards contain. They don't just decorate.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            Each card type has a role. Default holds content. Service sells.
            Testimonial builds trust. Stat earns credibility. Using the wrong
            type sends the wrong signal.
          </p>
        </div>

        {/* Default Card */}
        <CardSection
          label="Default Card"
          intent="A neutral container for content blocks. No visual hierarchy implied — the content inside carries the weight."
        >
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}>
            {[
              { title: "Project Overview", body: "A general-purpose card for layout structure, dashboards, and content grouping across the interface.", footer: "Last updated 3 days ago" },
              { title: "Meeting Notes", body: "Use default cards when the content itself defines the context and no additional visual signaling is needed.", footer: "Q3 Strategy Session" },
            ].map((card) => (
              <HoverCard key={card.title}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#9ca3af", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "12px", fontFamily: "var(--font-body)" }}>
                  Document
                </div>
                <h3 style={{ margin: "0 0 10px 0", fontSize: "17px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-heading)" }}>
                  {card.title}
                </h3>
                <p style={{ margin: "0 0 20px 0", fontSize: "14px", lineHeight: 1.7, color: "#6b7280", fontFamily: "var(--font-body)" }}>
                  {card.body}
                </p>
                <div style={{ borderTop: "1px solid rgba(20,34,53,0.07)", paddingTop: "14px", fontSize: "12px", color: "#9ca3af", fontFamily: "var(--font-body)" }}>
                  {card.footer}
                </div>
              </HoverCard>
            ))}
          </div>
        </CardSection>

        {/* Service Card */}
        <CardSection
          label="Service Card"
          intent="Sells a specific offering. Uses an icon, headline, body, and CTA. Visual weight is higher than default — it needs to convert."
        >
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}>
            {[
              { icon: <BarChartIcon />, color: "#dbeafe", accent: "#3b82f6", title: "Financial Planning", body: "Build a roadmap for sustainable growth with forecasting, budgeting, and risk analysis tailored to your business." },
              { icon: <BriefcaseIcon />, color: "#dcfce7", accent: "#16a34a", title: "Business Strategy", body: "Clarify your market position, competitive advantage, and long-term direction with expert advisory support." },
              { icon: <ShieldIcon />, color: "#fef9c3", accent: "#ca8a04", title: "Risk Management", body: "Identify vulnerabilities, build contingency plans, and protect what you've built with structured risk frameworks." },
            ].map((card) => (
              <HoverCard key={card.title} lift>
                <div style={{
                  width: "44px", height: "44px", borderRadius: "12px",
                  background: card.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "20px", color: card.accent,
                }}>
                  {card.icon}
                </div>
                <h3 style={{ margin: "0 0 10px 0", fontSize: "17px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-heading)" }}>
                  {card.title}
                </h3>
                <p style={{ margin: "0 0 20px 0", fontSize: "14px", lineHeight: 1.7, color: "#6b7280", fontFamily: "var(--font-body)", flex: 1 }}>
                  {card.body}
                </p>
                {/* ✅ useState hover component */}
                <LearnMoreLink accent={card.accent} />
              </HoverCard>
            ))}
          </div>
        </CardSection>

        {/* Testimonial Card */}
        <CardSection
          label="Testimonial Card"
          intent="Builds social proof. Trust is earned through specificity — real names, real roles, real outcomes. Vague quotes lose credibility."
        >
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}>
            {[
              { quote: "JSB gave us the clarity and structure we needed to make our biggest strategic decision with confidence.", name: "Marcus T.", role: "Founder, Detroit Manufacturing Co.", initials: "MT" },
              { quote: "Working with JSB felt like having a seasoned CFO in the room. The financial roadmap they built changed everything.", name: "Denise R.", role: "CEO, Midwest Retail Group", initials: "DR" },
            ].map((card) => (
              <HoverCard key={card.name} dark>
                <div style={{ fontSize: "48px", lineHeight: 1, color: "#F2C94C", fontFamily: "Georgia, serif", marginBottom: "8px", marginTop: "-8px" }}>
                  "
                </div>
                <p style={{ margin: "0 0 24px 0", fontSize: "15px", lineHeight: 1.8, color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-body)", fontStyle: "italic" }}>
                  {card.quote}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    background: "#F2C94C",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontWeight: 700, color: "#0A1A33",
                    fontFamily: "var(--font-body)", flexShrink: 0,
                  }}>
                    {card.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", fontFamily: "var(--font-body)" }}>
                      {card.name}
                    </div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}>
                      {card.role}
                    </div>
                  </div>
                </div>
              </HoverCard>
            ))}
          </div>
        </CardSection>

        {/* Stat Card */}
        <CardSection
          label="Stat Card"
          intent="Earns credibility through specificity. Numbers must be real — a precise stat is always more convincing than a round one."
        >
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}>
            {[
              { stat: "40+",   label: "Years Combined Experience", sub: "Across finance, ops, and strategy",        accent: "#F2C94C" },
              { stat: "200+",  label: "Businesses Advised",        sub: "From startups to mid-market firms",        accent: "#86efac" },
              { stat: "94%",   label: "Client Retention Rate",     sub: "Built on trust and measurable results",    accent: "#93c5fd" },
              { stat: "$1.2B+",label: "Capital Navigated",         sub: "Across funding rounds and acquisitions",   accent: "#f9a8d4" },
            ].map((card) => (
              <HoverCard key={card.stat} accent={card.accent}>
                <div style={{
                  fontSize: "42px", fontWeight: 700,
                  color: card.accent, fontFamily: "var(--font-heading)",
                  lineHeight: 1, marginBottom: "10px", letterSpacing: "-0.03em",
                }}>
                  {card.stat}
                </div>
                <div style={{ fontSize: "15px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-body)", marginBottom: "6px" }}>
                  {card.label}
                </div>
                <div style={{ fontSize: "13px", color: "#6b7280", lineHeight: 1.6, fontFamily: "var(--font-body)" }}>
                  {card.sub}
                </div>
              </HoverCard>
            ))}
          </div>
        </CardSection>

      </div>
    </section>
  );
}