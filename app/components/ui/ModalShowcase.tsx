"use client";

import { useState } from "react";

export default function ModalShowcase() {
  const [open, setOpen] = useState(false);

  return (
    <section
      style={{
        padding: "60px 24px",
        background: "var(--color-surface-elevated)",
        color: "var(--color-text-primary)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>Modal</h2>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "30px" }}>
          Example modal with overlay, actions, and backdrop click to close.
        </p>

        <button
          onClick={() => setOpen(true)}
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
          Open Modal
        </button>

        {open && (
          <div
            onClick={() => setOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
              zIndex: 1000,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "520px",
                background: "var(--color-surface)",
                borderRadius: "18px",
                border: "1px solid var(--color-border)",
                padding: "24px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: "12px", fontSize: "24px" }}>
                Confirm Strategy Session
              </h3>

              <p
                style={{
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.7,
                  marginBottom: "24px",
                }}
              >
                This modal demonstrates a focused action pattern for the design
                system. It includes a title, supporting text, and clear action buttons.
              </p>

              <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
                <button
                  onClick={() => setOpen(false)}
                  style={{
                    background: "transparent",
                    color: "var(--color-text-primary)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                    padding: "12px 18px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>

                <button
                  onClick={() => setOpen(false)}
                  style={{
                    background: "var(--color-accent)",
                    color: "var(--color-accent-foreground)",
                    border: "none",
                    borderRadius: "12px",
                    padding: "12px 18px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}