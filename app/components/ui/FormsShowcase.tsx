"use client";
import { useState } from "react";

const inputBase: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "10px",
  fontSize: "14px",
  fontFamily: "var(--font-body)",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  boxSizing: "border-box",
  background: "white",
  color: "#0A1A33",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontWeight: 700,
  fontSize: "13px",
  color: "#0A1A33",
  marginBottom: "6px",
  fontFamily: "var(--font-body)",
};

const hintStyle: React.CSSProperties = {
  fontSize: "12px",
  marginTop: "6px",
  fontFamily: "var(--font-body)",
  lineHeight: 1.5,
};

function Field({
  label,
  hint,
  error,
  success,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  success?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {label && <label style={labelStyle}>{label}</label>}
      {children}
      {error && <p style={{ ...hintStyle, color: "#b84040" }}>⚠ {error}</p>}
      {success && <p style={{ ...hintStyle, color: "#2f7a51" }}>✓ {success}</p>}
      {!error && !success && hint && (
        <p style={{ ...hintStyle, color: "#9ca3af" }}>{hint}</p>
      )}
    </div>
  );
}

function FocusInput({
  type = "text",
  placeholder,
  state,
  defaultValue,
}: {
  type?: string;
  placeholder?: string;
  state?: "error" | "success" | "disabled";
  defaultValue?: string;
}) {
  const [focused, setFocused] = useState(false);

  const borderColor =
    state === "error" ? "#b84040"
    : state === "success" ? "#2f7a51"
    : focused ? "#0A1A33"
    : "rgba(20,34,53,0.18)";

  const boxShadow =
    state === "error" && focused ? "0 0 0 3px rgba(184,64,64,0.12)"
    : state === "success" && focused ? "0 0 0 3px rgba(47,122,81,0.12)"
    : focused ? "0 0 0 3px rgba(10,26,51,0.08)"
    : "none";

  return (
    <input
      type={type}
      placeholder={placeholder}
      defaultValue={defaultValue}
      disabled={state === "disabled"}
      style={{
        ...inputBase,
        border: `1.5px solid ${borderColor}`,
        boxShadow,
        background: state === "disabled" ? "#f3f4f6" : "white",
        color: state === "disabled" ? "#9ca3af" : "#0A1A33",
        cursor: state === "disabled" ? "not-allowed" : "text",
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function CustomCheckbox({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked ?? false);
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        cursor: "pointer",
        fontSize: "14px",
        color: "#374151",
        fontFamily: "var(--font-body)",
        userSelect: "none",
      }}
      onClick={() => setChecked(!checked)}
    >
      <div style={{
        width: "18px",
        height: "18px",
        borderRadius: "5px",
        border: `2px solid ${checked ? "#0A1A33" : "rgba(20,34,53,0.25)"}`,
        background: checked ? "#0A1A33" : "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.15s",
        flexShrink: 0,
      }}>
        {checked && (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      {label}
    </label>
  );
}

function CustomRadio({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked ?? false);
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        cursor: "pointer",
        fontSize: "14px",
        color: "#374151",
        fontFamily: "var(--font-body)",
        userSelect: "none",
      }}
      onClick={() => setChecked(true)}
    >
      <div style={{
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        border: `2px solid ${checked ? "#0A1A33" : "rgba(20,34,53,0.25)"}`,
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.15s",
        flexShrink: 0,
      }}>
        {checked && (
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#0A1A33" }} />
        )}
      </div>
      {label}
    </label>
  );
}

function SectionLabel({ label, intent }: { label: string; intent: string }) {
  return (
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
  );
}

// ✅ useState hover instead of DOM manipulation
function SubmitButton({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#e6bc3a" : "#F2C94C",
        color: "#0A1A33",
        border: "none",
        borderRadius: "10px",
        padding: "13px 24px",
        fontWeight: 700,
        fontSize: "14px",
        cursor: "pointer",
        fontFamily: "var(--font-body)",
        boxShadow: hovered
          ? "0 8px 20px rgba(242,201,76,0.4)"
          : "0 4px 14px rgba(242,201,76,0.35)",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
        transition: "all 0.18s ease",
      }}
    >
      Submit Inquiry
    </button>
  );
}

export default function FormsShowcase() {
  const [submitted, setSubmitted] = useState(false);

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
            Forms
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
            Forms earn trust or lose it in seconds.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            Clear labels, immediate feedback, and consistent states reduce
            friction and signal professionalism. Every input state exists
            to guide — not confuse.
          </p>
        </div>

        {/* Input States */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="Input States"
            intent="Every state communicates — default invites, focus confirms, error corrects, success reassures, disabled explains."
          />
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
          }}>
            {[
              { label: "Default",  state: undefined,         hint: "Click to see focus state",              placeholder: "Enter full name" },
              { label: "Error",    state: "error" as const,  error: "This field is required.",              placeholder: "Enter email address", defaultValue: "not-an-email" },
              { label: "Success",  state: "success" as const,success: "Looks good!",                        placeholder: "", defaultValue: "salwa@example.com" },
              { label: "Disabled", state: "disabled" as const,hint: "This field is currently unavailable.", placeholder: "Unavailable", defaultValue: "Read only value" },
            ].map((item, i, arr) => (
              <div
                key={item.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: "24px",
                  alignItems: "center",
                  padding: "20px 28px",
                  borderBottom: i !== arr.length - 1 ? "1px solid rgba(20,34,53,0.06)" : "none",
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-body)" }}>
                  {item.label}
                </div>
                <Field label="" hint={item.hint} error={item.error} success={item.success}>
                  <FocusInput
                    placeholder={item.placeholder}
                    state={item.state}
                    defaultValue={item.defaultValue}
                  />
                </Field>
              </div>
            ))}
          </div>
        </div>

        {/* Select + Textarea */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="Select & Textarea"
            intent="Dropdowns reduce typos and constrain valid input. Textareas give room for context — limit to one per form."
          />
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            padding: "28px",
            boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
            display: "grid",
            gap: "24px",
          }}>
            <Field label="Service Needed" hint="Select the service closest to your current need.">
              <select style={{ ...inputBase, border: "1.5px solid rgba(20,34,53,0.18)", cursor: "pointer" }}>
                <option>Choose a service</option>
                <option>Business Advisory</option>
                <option>Operations Consulting</option>
                <option>Financial Readiness</option>
                <option>Growth Strategy</option>
              </select>
            </Field>
            <Field label="Project Details" hint="Describe your situation in 2–3 sentences. We read every submission.">
              <textarea
                rows={4}
                placeholder="Tell us about your business and what you're trying to solve..."
                style={{ ...inputBase, border: "1.5px solid rgba(20,34,53,0.18)", resize: "vertical", lineHeight: 1.6 }}
              />
            </Field>
          </div>
        </div>

        {/* Radios + Checkboxes */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="Selection Controls"
            intent="Radios enforce single choice. Checkboxes allow multiple. Never use one where the other belongs."
          />
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            padding: "28px",
            boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "32px",
          }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-body)", marginBottom: "14px" }}>
                Preferred Contact Method
              </div>
              <div style={{ display: "grid", gap: "12px" }}>
                <CustomRadio name="contact" label="Email" defaultChecked />
                <CustomRadio name="contact" label="Phone call" />
                <CustomRadio name="contact" label="Video meeting" />
              </div>
            </div>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-body)", marginBottom: "14px" }}>
                Services of Interest
              </div>
              <div style={{ display: "grid", gap: "12px" }}>
                <CustomCheckbox label="Financial Readiness" defaultChecked />
                <CustomCheckbox label="Operations Support" />
                <CustomCheckbox label="Growth Planning" />
              </div>
            </div>
          </div>
        </div>

        {/* In Context */}
        <div>
          <SectionLabel
            label="In Context — Full Form"
            intent="A complete inquiry form showing all elements working together with proper hierarchy and spacing."
          />
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            padding: "40px",
            boxShadow: "0 2px 12px rgba(16,35,63,0.04)",
            maxWidth: "600px",
          }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{
                  width: "56px", height: "56px", borderRadius: "50%",
                  background: "#dff5e8",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 16px",
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2f7a51" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "#0A1A33", fontFamily: "var(--font-heading)", marginBottom: "8px" }}>
                  Inquiry Submitted
                </div>
                <div style={{ fontSize: "14px", color: "#6b7280", fontFamily: "var(--font-body)", marginBottom: "24px" }}>
                  We'll be in touch within one business day.
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{
                    background: "transparent",
                    border: "1.5px solid rgba(20,34,53,0.15)",
                    borderRadius: "10px",
                    padding: "10px 20px",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#0A1A33",
                    cursor: "pointer",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Reset form
                </button>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <Field label="First Name"><FocusInput placeholder="Sarah" /></Field>
                  <Field label="Last Name"><FocusInput placeholder="Johnson" /></Field>
                </div>
                <Field label="Email Address" hint="We'll send confirmation here.">
                  <FocusInput type="email" placeholder="sarah@company.com" />
                </Field>
                <Field label="Service Needed">
                  <select style={{ ...inputBase, border: "1.5px solid rgba(20,34,53,0.18)", cursor: "pointer" }}>
                    <option>Choose a service</option>
                    <option>Business Advisory</option>
                    <option>Operations Consulting</option>
                    <option>Financial Readiness</option>
                    <option>Growth Strategy</option>
                  </select>
                </Field>
                <Field label="Tell us about your situation">
                  <textarea
                    rows={4}
                    placeholder="What challenge are you trying to solve?"
                    style={{ ...inputBase, border: "1.5px solid rgba(20,34,53,0.18)", resize: "vertical", lineHeight: 1.6 }}
                  />
                </Field>
                <CustomCheckbox label="I agree to be contacted about my inquiry." />
                {/* ✅ SubmitButton uses useState */}
                <SubmitButton onClick={() => setSubmitted(true)} />
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}