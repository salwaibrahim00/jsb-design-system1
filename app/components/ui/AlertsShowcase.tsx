"use client";
import { useState } from "react";

const alertTypes = [
  {
    key: "info",
    label: "Info",
    message: "Your account is being reviewed. This usually takes one business day.",
    accent: "#3b82f6",
    background: "#f0f6ff",
    border: "rgba(59,130,246,0.2)",
    iconBg: "#dbeafe",
    intent: "Neutral system messages. No action required — just awareness.",
    action: "Learn more",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  {
    key: "success",
    label: "Success",
    message: "Your inquiry has been submitted. We'll be in touch within one business day.",
    accent: "#2f7a51",
    background: "#f0faf4",
    border: "rgba(47,122,81,0.2)",
    iconBg: "#dcfce7",
    intent: "Confirms a completed action. Should appear briefly and resolve on its own when possible.",
    action: "View submission",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2f7a51" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    key: "warning",
    label: "Warning",
    message: "Your session expires in 5 minutes. Save your work to avoid losing progress.",
    accent: "#c27c00",
    background: "#fffbeb",
    border: "rgba(194,124,0,0.2)",
    iconBg: "#fef3c7",
    intent: "Soft urgency. The user can still proceed but should be aware of a risk.",
    action: "Save now",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c27c00" strokeWidth="2.5">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    key: "error",
    label: "Error",
    message: "We couldn't process your payment. Please check your details and try again.",
    accent: "#b84040",
    background: "#fff5f5",
    border: "rgba(184,64,64,0.2)",
    iconBg: "#fee2e2",
    intent: "Something failed. Be specific — vague error messages erode trust immediately.",
    action: "Retry",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b84040" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    ),
  },
];

type AlertType = (typeof alertTypes)[0];

// ✅ Row-level dismiss — hides the entire row including intent text
function AlertRow({ alert, isLast }: { alert: AlertType; isLast: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 260px",
      gap: "32px",
      alignItems: "center",
      padding: "20px 28px",
      borderBottom: isLast ? "none" : "1px solid rgba(20,34,53,0.06)",
    }}>
      <AlertCard alert={alert} onDismiss={() => setDismissed(true)} />
      <div style={{
        fontSize: "13px",
        lineHeight: 1.7,
        color: "#6b7280",
        fontFamily: "var(--font-body)",
        fontStyle: "italic",
      }}>
        {alert.intent}
      </div>
    </div>
  );
}

function AlertCard({
  alert,
  onDismiss,
  showAction,
}: {
  alert: AlertType;
  onDismiss?: () => void;
  showAction?: boolean;
}) {
  return (
    <div style={{
      display: "flex",
      gap: "12px",
      alignItems: "flex-start",
      background: alert.background,
      borderRadius: "12px",
      padding: "14px 16px",
      border: `1.5px solid ${alert.border}`,
      position: "relative",
    }}>
      {/* Left accent bar */}
      <div style={{
        position: "absolute",
        left: 0, top: 0, bottom: 0,
        width: "4px",
        borderRadius: "12px 0 0 12px",
        background: alert.accent,
      }} />

      {/* Icon */}
      <div style={{
        width: "30px", height: "30px",
        borderRadius: "8px",
        background: alert.iconBg,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
        marginLeft: "8px",
      }}>
        {alert.icon}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: "14px", fontWeight: 700,
          color: "#0A1A33", fontFamily: "var(--font-body)", marginBottom: "3px",
        }}>
          {alert.label}
        </div>
        <p style={{
          margin: 0, fontSize: "14px", lineHeight: 1.65,
          color: "#4b5563", fontFamily: "var(--font-body)",
        }}>
          {alert.message}
        </p>
        {showAction && (
          <button style={{
            marginTop: "10px",
            background: alert.accent, color: "white",
            border: "none", borderRadius: "7px",
            padding: "6px 14px", fontSize: "12px",
            fontWeight: 700, cursor: "pointer",
            fontFamily: "var(--font-body)",
          }}>
            {alert.action}
          </button>
        )}
      </div>

      {/* Dismiss */}
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{
            background: "transparent", border: "none",
            cursor: "pointer", color: "#9ca3af",
            padding: "2px", display: "flex",
            alignItems: "center", flexShrink: 0,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}

function SectionLabel({ label, intent }: { label: string; intent: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "12px" }}>
      <div style={{
        fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase",
        color: "#9ca3af", fontWeight: 700, fontFamily: "var(--font-body)", whiteSpace: "nowrap",
      }}>
        {label}
      </div>
      <div style={{ fontSize: "13px", color: "#6b7280", fontFamily: "var(--font-body)", fontStyle: "italic" }}>
        {intent}
      </div>
    </div>
  );
}

// ✅ With Actions uses its own independent state — dismissing in Variants 
// doesn't affect these instances
function DismissableActionAlert({ alert }: { alert: AlertType }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return <AlertCard alert={alert} onDismiss={() => setDismissed(true)} showAction />;
}

export default function AlertsShowcase() {
  return (
    <section style={{ padding: "96px 24px", background: "linear-gradient(to bottom, #fcfaf6, #ffffff)" }}>
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "64px" }}>
          <p style={{
            fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase",
            color: "#F2C94C", fontWeight: 700, margin: "0 0 14px 0", fontFamily: "var(--font-body)",
          }}>
            Feedback
          </p>
          <h2 style={{
            fontSize: "42px", lineHeight: 1.08, letterSpacing: "-0.03em",
            fontWeight: 700, margin: "0 0 16px 0", maxWidth: "700px",
            fontFamily: "var(--font-heading)", color: "#0A1A33",
          }}>
            Alerts speak when the system needs to. Make them worth listening to.
          </h2>
          <p style={{
            fontSize: "18px", lineHeight: 1.75, color: "#6b7280",
            maxWidth: "680px", margin: 0, fontFamily: "var(--font-body)",
          }}>
            Color, icon, and copy work together to communicate type before the user
            reads a word. Vague alerts destroy trust. Specific alerts build it.
          </p>
        </div>

        {/* Variants */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="Variants"
            intent="Each type has a psychological role — awareness, confirmation, caution, correction."
          />
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          }}>
            {alertTypes.map((alert, i) => (
              <AlertRow
                key={alert.key}
                alert={alert}
                isLast={i === alertTypes.length - 1}
              />
            ))}
          </div>
        </div>

        {/* With Actions */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="With Actions"
            intent="When an alert requires a user response, pair it with a clear CTA. One action maximum."
          />
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            padding: "28px",
            boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
            display: "grid",
            gap: "16px",
          }}>
            {[alertTypes[2], alertTypes[3]].map((alert) => (
              <DismissableActionAlert key={alert.key + "-action"} alert={alert} />
            ))}
          </div>
        </div>

        {/* Banner */}
        <div>
          <SectionLabel
            label="Banner"
            intent="Full-width alerts for page-level messages — maintenance, outages, or global announcements."
          />
          <div style={{ display: "grid", gap: "12px" }}>
            {[alertTypes[0], alertTypes[2]].map((alert) => (
              <div
                key={alert.key + "-banner"}
                style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  background: alert.background,
                  border: `1.5px solid ${alert.border}`,
                  borderRadius: "12px", padding: "14px 20px",
                  position: "relative",
                }}
              >
                <div style={{
                  position: "absolute", left: 0, top: 0, bottom: 0,
                  width: "4px", borderRadius: "12px 0 0 12px",
                  background: alert.accent,
                }} />
                <div style={{
                  width: "26px", height: "26px", borderRadius: "7px",
                  background: alert.iconBg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, marginLeft: "8px",
                }}>
                  {alert.icon}
                </div>
                <div style={{
                  flex: 1, fontSize: "14px",
                  fontFamily: "var(--font-body)", color: "#0A1A33",
                }}>
                  <strong style={{ fontWeight: 700 }}>{alert.label}: </strong>
                  {alert.message}
                </div>
                <button style={{
                  background: alert.accent, color: "white",
                  border: "none", borderRadius: "7px",
                  padding: "7px 14px", fontSize: "12px",
                  fontWeight: 700, cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  whiteSpace: "nowrap", flexShrink: 0,
                }}>
                  {alert.action}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}