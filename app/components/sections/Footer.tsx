"use client";
import { useState } from "react";

function FooterLink({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      style={{
        display: "block",
        fontFamily: "var(--font-body)",
        fontSize: "14px",
        color: hovered ? "#F2C94C" : "#9ca3af",
        textDecoration: "none",
        marginBottom: "10px",
        transition: "color 0.15s",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {label}
    </a>
  );
}

function SocialIcon({ href, children }: { href: string; children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      style={{
        width: "36px",
        height: "36px",
        borderRadius: "8px",
        background: hovered ? "rgba(242,201,76,0.15)" : "rgba(255,255,255,0.06)",
        border: `1px solid ${hovered ? "rgba(242,201,76,0.3)" : "rgba(255,255,255,0.08)"}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: hovered ? "#F2C94C" : "#6b7280",
        transition: "all 0.15s",
        textDecoration: "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </a>
  );
}

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Colors", href: "#colors" },
  { label: "Typography", href: "#type" },
  { label: "Spacing", href: "#spacing" },
  { label: "Components", href: "#badges" },
];

const resourceLinks = [
  { label: "Buttons", href: "#buttons" },
  { label: "Cards", href: "#cards" },
  { label: "Forms", href: "#forms" },
  { label: "Modals", href: "#modals" },
  { label: "Toasts", href: "#toasts" },
];

export default function Footer() {
  const [emailHovered, setEmailHovered] = useState(false);

  return (
    <footer style={{
      background: "#0A1A33",
      color: "white",
      padding: "72px 24px 0",
      marginTop: "80px",
    }}>
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>

        {/* Top CTA banner */}
        <div style={{
          background: "rgba(242,201,76,0.07)",
          border: "1px solid rgba(242,201,76,0.15)",
          borderRadius: "20px",
          padding: "40px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "32px",
          flexWrap: "wrap",
          marginBottom: "64px",
        }}>
          <div>
            <h3 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "24px",
              fontWeight: 700,
              color: "#ffffff",
              margin: "0 0 8px 0",
              letterSpacing: "-0.02em",
            }}>
              Ready to make your next move with clarity?
            </h3>
            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "#9ca3af",
              margin: 0,
              lineHeight: 1.6,
            }}>
              Book a free 30-minute strategy call. No commitment — just an honest conversation.
            </p>
          </div>
          <button
            style={{
              background: "#F2C94C",
              color: "#0A1A33",
              border: "none",
              borderRadius: "10px",
              padding: "14px 26px",
              fontWeight: 700,
              fontSize: "14px",
              fontFamily: "var(--font-body)",
              cursor: "pointer",
              whiteSpace: "nowrap",
              flexShrink: 0,
              boxShadow: "0 4px 14px rgba(242,201,76,0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(242,201,76,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 14px rgba(242,201,76,0.3)";
            }}
          >
            Schedule a Free Strategy Call
          </button>
        </div>

        {/* Main grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.8fr 1fr 1fr 1fr",
          gap: "48px",
          paddingBottom: "48px",
        }}>

          {/* Brand col */}
          <div>
            {/* Logo mark */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{
                width: "40px",
                height: "40px",
                background: "#F2C94C",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "13px",
                color: "#0A1A33",
                letterSpacing: "0.5px",
                flexShrink: 0,
              }}>
                JSB
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 700, color: "#ffffff" }}>
                  JSB Business Solutions Group
                </div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: "11px", color: "#4b5563" }}>
                  Detroit, Michigan
                </div>
              </div>
            </div>

            <p style={{
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              color: "#6b7280",
              lineHeight: 1.75,
              margin: "0 0 24px 0",
              maxWidth: "280px",
            }}>
              Helping entrepreneurs make better business decisions with real-world strategy and execution support.
            </p>

            {/* Social icons */}
            <div style={{ display: "flex", gap: "8px" }}>
              <SocialIcon href="#">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                  <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Nav col */}
          <div>
            <div style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 700,
              color: "#4b5563",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}>
              Design System
            </div>
            {navLinks.map((link) => (
              <FooterLink key={link.label} {...link} />
            ))}
          </div>

          {/* Resources col */}
          <div>
            <div style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 700,
              color: "#4b5563",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}>
              Components
            </div>
            {resourceLinks.map((link) => (
              <FooterLink key={link.label} {...link} />
            ))}
          </div>

          {/* Contact col */}
          <div>
            <div style={{
              fontFamily: "var(--font-body)",
              fontSize: "11px",
              fontWeight: 700,
              color: "#4b5563",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}>
              Contact
            </div>
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "8px",
              marginBottom: "14px",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="2" style={{ marginTop: "1px", flexShrink: 0 }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#6b7280", lineHeight: 1.6 }}>
                Detroit, Michigan
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="2" style={{ flexShrink: 0 }}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <a
                href="mailto:info@jsbbsg.com"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: emailHovered ? "#F2C94C" : "#6b7280",
                  textDecoration: "none",
                  transition: "color 0.15s",
                }}
                onMouseEnter={() => setEmailHovered(true)}
                onMouseLeave={() => setEmailHovered(false)}
              >
                info@jsbbsg.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "20px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            color: "#4b5563",
          }}>
            © 2026 JSB Business Solutions Group. All rights reserved.
          </span>
          <span style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            color: "#4b5563",
          }}>
            Built with the JSB Design System
          </span>
        </div>

      </div>
    </footer>
  );
}