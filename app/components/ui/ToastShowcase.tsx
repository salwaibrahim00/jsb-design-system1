"use client";

import { useEffect, useState } from "react";

export default function ToastShowcase() {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!showToast) return;

    const timer = setTimeout(() => {
      setShowToast(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showToast]);

  return (
    <section
      style={{
        padding: "60px 24px",
        background: "var(--color-surface)",
        color: "var(--color-text-primary)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>Toast</h2>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "30px" }}>
          Trigger a temporary toast notification that dismisses automatically.
        </p>

        <button
          onClick={() => setShowToast(true)}
          style={{
            background: "var(--color-accent)",
            color: "var(--color-accent-foreground)",
            border: "none",
            borderRadius: "12px",
            padding: "14px 22px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Show Toast
        </button>
      </div>

      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            background: "var(--color-text-primary)",
            color: "white",
            padding: "16px 20px",
            borderRadius: "14px",
            boxShadow: "0 14px 40px rgba(0,0,0,0.18)",
            zIndex: 1000,
            minWidth: "280px",
          }}
        >
          <strong style={{ display: "block", marginBottom: "6px" }}>
            Success
          </strong>
          <span style={{ color: "#d7dbe5" }}>
            Your design system change was saved.
          </span>
        </div>
      )}
    </section>
  );
}