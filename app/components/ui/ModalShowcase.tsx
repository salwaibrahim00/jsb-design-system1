"use client";
import { useState, useEffect } from "react";

type ModalType = "confirm" | "destructive" | "form" | "info" | null;

function Modal({ type, onClose }: { type: ModalType; onClose: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 180);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const configs = {
    confirm: {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
      iconBg: "#dbeafe",
      title: "Confirm Strategy Session",
      body: "You're about to schedule a 90-minute strategy session with the JSB advisory team. A confirmation will be sent to your email address on file.",
      primary: { label: "Confirm Booking", color: "#F2C94C", text: "#0A1A33" },
      secondary: "Cancel",
    },
    destructive: {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#b84040" strokeWidth="2.5">
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      iconBg: "#fee2e2",
      title: "Delete Client Record",
      body: "This will permanently remove the client record and all associated documents. This action cannot be undone — make sure you have a backup before proceeding.",
      primary: { label: "Delete Permanently", color: "#b84040", text: "#ffffff" },
      secondary: "Keep Record",
    },
    info: {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2f7a51" strokeWidth="2.5">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ),
      iconBg: "#dff5e8",
      title: "Submission Received",
      body: "Your business inquiry has been submitted successfully. A member of the JSB advisory team will review your request and reach out within one business day.",
      primary: { label: "Got it", color: "#0A1A33", text: "#ffffff" },
      secondary: null,
    },
    form: {
      icon: null,
      iconBg: null,
      title: "Request a Consultation",
      body: null,
      primary: { label: "Send Request", color: "#F2C94C", text: "#0A1A33" },
      secondary: "Cancel",
    },
  };

  if (!type) return null;
  const config = configs[type];

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        background: `rgba(10,26,51,${visible ? 0.55 : 0})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        zIndex: 1000,
        transition: "background 0.18s ease",
        backdropFilter: "blur(2px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "white",
          borderRadius: "20px",
          border: "1px solid rgba(20,34,53,0.08)",
          boxShadow: "0 24px 64px rgba(10,26,51,0.22)",
          overflow: "hidden",
          transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.97)",
          opacity: visible ? 1 : 0,
          transition: "transform 0.18s ease, opacity 0.18s ease",
        }}
      >
        {/* Header */}
        <div style={{
          padding: "24px 24px 0",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "16px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {config.icon && (
              <div style={{
                width: "44px", height: "44px", borderRadius: "12px",
                background: config.iconBg!,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                {config.icon}
              </div>
            )}
            <h3 style={{
              margin: 0,
              fontSize: "18px",
              fontWeight: 700,
              color: "#0A1A33",
              fontFamily: "var(--font-heading)",
              lineHeight: 1.3,
            }}>
              {config.title}
            </h3>
          </div>

          <button
            onClick={handleClose}
            style={{
              background: "#f3f4f6",
              border: "none",
              borderRadius: "8px",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
              color: "#6b7280",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "16px 24px 24px" }}>
          {config.body && (
            <p style={{
              margin: "0 0 24px 0",
              fontSize: "14px",
              lineHeight: 1.75,
              color: "#6b7280",
              fontFamily: "var(--font-body)",
            }}>
              {config.body}
            </p>
          )}

          {type === "form" && (
            <div style={{ display: "grid", gap: "16px", marginBottom: "24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {["First Name", "Last Name"].map((label) => (
                  <div key={label}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#0A1A33", marginBottom: "6px", fontFamily: "var(--font-body)" }}>
                      {label}
                    </label>
                    <input
                      placeholder={label === "First Name" ? "Sarah" : "Johnson"}
                      style={{
                        width: "100%", padding: "10px 12px", borderRadius: "8px",
                        border: "1.5px solid rgba(20,34,53,0.15)", fontSize: "14px",
                        fontFamily: "var(--font-body)", boxSizing: "border-box", outline: "none",
                      }}
                    />
                  </div>
                ))}
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#0A1A33", marginBottom: "6px", fontFamily: "var(--font-body)" }}>
                  Service Needed
                </label>
                <select style={{
                  width: "100%", padding: "10px 12px", borderRadius: "8px",
                  border: "1.5px solid rgba(20,34,53,0.15)", fontSize: "14px",
                  fontFamily: "var(--font-body)", boxSizing: "border-box",
                }}>
                  <option>Choose a service</option>
                  <option>Financial Readiness</option>
                  <option>Growth Strategy</option>
                  <option>Operations Consulting</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#0A1A33", marginBottom: "6px", fontFamily: "var(--font-body)" }}>
                  Brief Description
                </label>
                <textarea
                  rows={3}
                  placeholder="What are you trying to solve?"
                  style={{
                    width: "100%", padding: "10px 12px", borderRadius: "8px",
                    border: "1.5px solid rgba(20,34,53,0.15)", fontSize: "14px",
                    fontFamily: "var(--font-body)", boxSizing: "border-box",
                    resize: "none", outline: "none",
                  }}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div style={{
            display: "flex",
            gap: "10px",
            justifyContent: "flex-end",
            borderTop: "1px solid rgba(20,34,53,0.07)",
            paddingTop: "20px",
          }}>
            {config.secondary && (
              <button
                onClick={handleClose}
                style={{
                  background: "transparent",
                  color: "#374151",
                  border: "1.5px solid rgba(20,34,53,0.15)",
                  borderRadius: "10px",
                  padding: "10px 18px",
                  fontWeight: 600,
                  fontSize: "14px",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                }}
              >
                {config.secondary}
              </button>
            )}
            <button
              onClick={handleClose}
              style={{
                background: config.primary.color,
                color: config.primary.text,
                border: "none",
                borderRadius: "10px",
                padding: "10px 20px",
                fontWeight: 700,
                fontSize: "14px",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                boxShadow:
                  config.primary.color === "#F2C94C"
                    ? "0 4px 14px rgba(242,201,76,0.35)"
                    : config.primary.color === "#b84040"
                    ? "0 4px 14px rgba(184,64,64,0.25)"
                    : "none",
              }}
            >
              {config.primary.label}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ label, intent }: { label: string; intent: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "12px" }}>
      <div style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#9ca3af", fontWeight: 700, fontFamily: "var(--font-body)", whiteSpace: "nowrap" }}>
        {label}
      </div>
      <div style={{ fontSize: "13px", color: "#6b7280", fontFamily: "var(--font-body)", fontStyle: "italic" }}>
        {intent}
      </div>
    </div>
  );
}

const triggers: { type: ModalType; label: string; intent: string; btnColor: string; btnText: string }[] = [
  { type: "confirm",     label: "Confirmation",   intent: "Used before any action that costs the user time or effort to undo. Reduces accidental submissions.",          btnColor: "#F2C94C", btnText: "#0A1A33" },
  { type: "destructive", label: "Destructive",    intent: "Reserved for permanent or irreversible actions. The red signals danger before the user reads the title.",    btnColor: "#b84040", btnText: "#ffffff" },
  { type: "form",        label: "Form Modal",     intent: "Collects information in context without navigating away. Keep fields under 5 — more belongs on a full page.", btnColor: "#0A1A33", btnText: "#ffffff" },
  { type: "info",        label: "Success / Info", intent: "Acknowledges a completed action. Often auto-dismissable. One button maximum — no decision required.",         btnColor: "#2f7a51", btnText: "#ffffff" },
];

export default function ModalShowcase() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  return (
    <section style={{ padding: "96px 24px", background: "var(--color-surface-elevated)" }}>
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
            Modals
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
            Modals interrupt. Use them only when the moment demands full attention.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            A modal is a forced pause. It removes all other context and demands
            a decision. Use sparingly — every unnecessary modal trains users to
            dismiss without reading.
          </p>
        </div>

        {/* Trigger grid */}
        <SectionLabel
          label="Variants"
          intent="Click each to preview. Press Escape or click the backdrop to dismiss."
        />
        <div style={{
          background: "white",
          border: "1px solid rgba(20,34,53,0.08)",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          marginBottom: "32px",
        }}>
          {triggers.map((t, i) => (
            <div
              key={t.type}
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                gap: "32px",
                alignItems: "center",
                padding: "24px 32px",
                borderBottom: i !== triggers.length - 1 ? "1px solid rgba(20,34,53,0.06)" : "none",
              }}
            >
              <button
                onClick={() => setActiveModal(t.type)}
                style={{
                  background: t.btnColor,
                  color: t.btnText,
                  border: "none",
                  borderRadius: "10px",
                  padding: "11px 20px",
                  fontWeight: 700,
                  fontSize: "14px",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: t.btnColor === "#F2C94C" ? "0 4px 14px rgba(242,201,76,0.3)" : "none",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="12" y1="9" x2="12" y2="15" />
                </svg>
                {t.label}
              </button>
              <div style={{ fontSize: "13px", lineHeight: 1.7, color: "#6b7280", fontFamily: "var(--font-body)", fontStyle: "italic" }}>
                {t.intent}
              </div>
            </div>
          ))}
        </div>

        {/* Behavior notes */}
        <SectionLabel
          label="Behavior Rules"
          intent="These constraints are not optional — they define accessible, trustworthy modal patterns."
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
          {[
            { label: "Backdrop click", note: "Always closes the modal. Never trap the user." },
            { label: "Escape key",     note: "Keyboard dismissal is required for accessibility." },
            { label: "Scroll lock",    note: "Background should not scroll while modal is open." },
            { label: "Focus trap",     note: "Tab key should cycle only within the modal when open." },
          ].map((item) => (
            <div key={item.label} style={{
              background: "white",
              border: "1px solid rgba(20,34,53,0.08)",
              borderRadius: "12px",
              padding: "18px 20px",
              boxShadow: "0 2px 8px rgba(16,35,63,0.03)",
            }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-body)", marginBottom: "6px" }}>
                {item.label}
              </div>
              <div style={{ fontSize: "13px", color: "#6b7280", fontFamily: "var(--font-body)", lineHeight: 1.6 }}>
                {item.note}
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeModal && <Modal type={activeModal} onClose={() => setActiveModal(null)} />}
    </section>
  );
}