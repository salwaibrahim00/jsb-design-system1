"use client";
import React from "react";

export default function FormsShowcase() {
  return (
    <section
      id="forms"
      style={{
        padding: "80px 24px",
        background: "var(--color-surface-elevated)",
        color: "var(--color-text-primary)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Section Header */}
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "32px",
            fontWeight: 700,
            marginBottom: "12px",
          }}
        >
          Forms
        </h2>
        <p
          style={{
            color: "var(--color-text-secondary)",
            marginBottom: "40px",
            fontFamily: "var(--font-body)",
            fontSize: "18px",
            maxWidth: "640px",
            lineHeight: 1.5,
          }}
        >
          Interactive inputs, selects, toggles, and feedback states — designed for
          clarity, accessibility, and a consistent user experience throughout the JSB system.
        </p>

        {/* Form Block */}
        <form
          style={{
            display: "grid",
            gap: "24px",
            maxWidth: "720px",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "16px",
            padding: "32px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
          }}
        >
          {/* Name Field */}
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "8px" }}>
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid var(--color-border)",
                background: "white",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "var(--color-accent)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "var(--color-border)")
              }
            />
            <p style={{ color: "var(--color-text-muted)", fontSize: "14px", marginTop: "8px" }}>
              Use your business or personal name.
            </p>
          </div>

          {/* Email Field (Error State) */}
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "8px" }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid var(--color-destructive)",
                background: "white",
              }}
            />
            <p style={{ color: "var(--color-destructive)", fontSize: "14px", marginTop: "8px" }}>
              Please enter a valid email address.
            </p>
          </div>

          {/* Select */}
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "8px" }}>
              Service Needed
            </label>
            <select
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid var(--color-border)",
                background: "white",
              }}
            >
              <option>Choose a service</option>
              <option>Business Advisory</option>
              <option>Operations Consulting</option>
              <option>Financial Readiness</option>
              <option>Growth Strategy</option>
            </select>
          </div>

          {/* Textarea */}
          <div>
            <label style={{ display: "block", fontWeight: 600, marginBottom: "8px" }}>
              Project Details
            </label>
            <textarea
              rows={5}
              placeholder="Tell us more about your business needs"
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid var(--color-border)",
                background: "white",
                resize: "vertical",
              }}
            />
          </div>

          {/* Radio Group */}
          <div>
            <p style={{ fontWeight: 600, marginBottom: "10px" }}>Preferred Contact Method</p>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <input type="radio" name="contactMethod" /> Email
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <input type="radio" name="contactMethod" /> Phone
              </label>
            </div>
          </div>

          {/* Checkbox Group */}
          <div>
            <p style={{ fontWeight: 600, marginBottom: "10px" }}>Services of Interest</p>
            <div style={{ display: "grid", gap: "10px" }}>
              {["Financial Readiness", "Operations Support", "Growth Planning"].map((service) => (
                <label key={service} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <input type="checkbox" /> {service}
                </label>
              ))}
            </div>
          </div>

          {/* Agreement */}
          <div>
            <label style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input type="checkbox" /> I agree to be contacted about my request.
            </label>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="button"
              style={{
                background: "var(--color-accent)",
                color: "var(--color-accent-foreground)",
                border: "none",
                borderRadius: "10px",
                padding: "14px 22px",
                fontWeight: 700,
                cursor: "pointer",
                transition: "background 0.25s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--color-accent-hover)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--color-accent)")
              }
            >
              Submit Inquiry
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
