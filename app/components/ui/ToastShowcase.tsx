"use client";
import { useEffect, useState, useRef } from "react";

type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: number;
  type: ToastType;
  title: string;
  message: string;
}

const toastConfig: Record<ToastType, {
  accent: string; bg: string; border: string; iconBg: string;
  icon: React.ReactNode; intent: string; title: string; message: string;
}> = {
  success: {
    accent: "#2f7a51", bg: "#f0faf4", border: "rgba(47,122,81,0.2)", iconBg: "#dcfce7",
    intent: "Confirms a completed action. Auto-dismisses — no decision needed.",
    title: "Changes Saved", message: "Your design token updates have been applied.",
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2f7a51" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>,
  },
  error: {
    accent: "#b84040", bg: "#fff5f5", border: "rgba(184,64,64,0.2)", iconBg: "#fee2e2",
    intent: "Reports a failure. Be specific — 'Something went wrong' is never enough.",
    title: "Upload Failed", message: "The file exceeds the 10MB limit. Try compressing it first.",
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b84040" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>,
  },
  warning: {
    accent: "#c27c00", bg: "#fffbeb", border: "rgba(194,124,0,0.2)", iconBg: "#fef3c7",
    intent: "Flags a risk without blocking the user. Disappears but shouldn't be ignored.",
    title: "Session Expiring", message: "You'll be logged out in 5 minutes. Save your work.",
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c27c00" strokeWidth="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
  },
  info: {
    accent: "#3b82f6", bg: "#f0f6ff", border: "rgba(59,130,246,0.2)", iconBg: "#dbeafe",
    intent: "Shares context without urgency. Use for background system activity.",
    title: "Sync in Progress", message: "Your data is syncing across devices. This may take a moment.",
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>,
  },
};

const DURATION = 4000;

function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: number) => void }) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(100);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const config = toastConfig[toast.type];

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));

    const tick = (now: number) => {
      if (!startRef.current) startRef.current = now;
      const elapsed = now - startRef.current;
      const remaining = Math.max(0, 100 - (elapsed / DURATION) * 100);
      setProgress(remaining);
      if (remaining > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        handleRemove();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  const handleRemove = () => {
    setVisible(false);
    setTimeout(() => onRemove(toast.id), 200);
  };

  return (
    <div style={{
      background: "white",
      border: `1.5px solid ${config.border}`,
      borderRadius: "14px",
      boxShadow: "0 8px 32px rgba(10,26,51,0.12)",
      overflow: "hidden",
      transform: visible ? "translateX(0)" : "translateX(110%)",
      opacity: visible ? 1 : 0,
      transition: "transform 0.22s ease, opacity 0.22s ease",
      minWidth: "300px",
      maxWidth: "360px",
      position: "relative",
    }}>
      {/* Left accent */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0,
        width: "4px", background: config.accent,
      }} />

      <div style={{ padding: "14px 16px 14px 20px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
        {/* Icon */}
        <div style={{
          width: "28px", height: "28px", borderRadius: "8px",
          background: config.iconBg,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          {config.icon}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: "13px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-body)", marginBottom: "2px" }}>
            {toast.title}
          </div>
          <div style={{ fontSize: "13px", color: "#6b7280", fontFamily: "var(--font-body)", lineHeight: 1.5 }}>
            {toast.message}
          </div>
        </div>

        {/* Dismiss */}
        <button
          onClick={handleRemove}
          style={{
            background: "transparent", border: "none", cursor: "pointer",
            color: "#9ca3af", padding: "2px", flexShrink: 0,
            display: "flex", alignItems: "center",
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ height: "3px", background: "rgba(20,34,53,0.06)" }}>
        <div style={{
          height: "100%", background: config.accent,
          width: `${progress}%`,
          transition: "width 0.1s linear",
        }} />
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

export default function ToastShowcase() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counterRef = useRef(0);

  const fire = (type: ToastType) => {
    const config = toastConfig[type];
    setToasts((prev) => [
      ...prev,
      { id: counterRef.current++, type, title: config.title, message: config.message },
    ]);
  };

  const remove = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const types: ToastType[] = ["success", "error", "warning", "info"];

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
            Toasts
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
            Toasts inform. They never ask for a decision.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            A toast is ephemeral feedback — it appears, informs, and disappears.
            If the user needs to respond, use an alert or modal instead.
          </p>
        </div>

        {/* Trigger table */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="Variants"
            intent="Click to fire each type. Multiple toasts stack — try firing several."
          />
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          }}>
            {types.map((type, i) => {
              const config = toastConfig[type];
              return (
                <div
                  key={type}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "160px 1fr",
                    gap: "32px",
                    alignItems: "center",
                    padding: "20px 28px",
                    borderBottom: i !== types.length - 1 ? "1px solid rgba(20,34,53,0.06)" : "none",
                  }}
                >
                  <button
                    onClick={() => fire(type)}
                    style={{
                      background: config.bg,
                      color: config.accent,
                      border: `1.5px solid ${config.border}`,
                      borderRadius: "10px",
                      padding: "10px 16px",
                      fontWeight: 700,
                      fontSize: "13px",
                      cursor: "pointer",
                      fontFamily: "var(--font-body)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      textTransform: "capitalize",
                    }}
                  >
                    <div style={{
                      width: "22px", height: "22px", borderRadius: "6px",
                      background: config.iconBg,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {config.icon}
                    </div>
                    {type}
                  </button>
                  <div style={{ fontSize: "13px", lineHeight: 1.7, color: "#6b7280", fontFamily: "var(--font-body)", fontStyle: "italic" }}>
                    {config.intent}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rules */}
        <div>
          <SectionLabel
            label="Rules"
            intent="Toasts have strict behavioral constraints — break them and they become noise."
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
            {[
              { label: "Auto-dismiss",      note: "4 seconds default. Error toasts may stay longer since they signal action." },
              { label: "Always dismissible", note: "Never remove the X. Users must always be able to close immediately." },
              { label: "Stack, don't replace", note: "Multiple toasts stack vertically. Never overwrite an existing toast." },
              { label: "No decisions",      note: "If a response is required, use an alert or modal — not a toast." },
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

      </div>

      {/* Toast stack — bottom right, outside the maxWidth container intentionally */}
      <div style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 1000,
        alignItems: "flex-end",
      }}>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={remove} />
        ))}
      </div>
    </section>
  );
}