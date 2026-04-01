export default function CardsShowcase() {
  return (
    <section
      style={{
        padding: "60px 24px",
        background: "var(--color-surface)",
        color: "var(--color-text-primary)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "32px", marginBottom: "12px" }}>Cards</h2>
        <p style={{ color: "var(--color-text-secondary)", marginBottom: "30px" }}>
          Default, service, testimonial, and stat card examples.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          <div
            style={{
              background: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "24px",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Default Card</h3>
            <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
              A general purpose card for content blocks and layout structure.
            </p>
            <p style={{ marginBottom: 0, color: "var(--color-text-muted)", fontSize: "14px" }}>
              Footer text
            </p>
          </div>

          <div
            style={{
              background: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "24px",
            }}
          >
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>📈</div>
            <h3 style={{ marginTop: 0 }}>Service Card</h3>
            <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
              Financial readiness and growth planning support for serious business owners.
            </p>
            <a href="#" style={{ color: "var(--color-accent)", fontWeight: 600 }}>
              Learn more
            </a>
          </div>

          <div
            style={{
              background: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "24px",
            }}
          >
            <p style={{ fontStyle: "italic", lineHeight: 1.7 }}>
              “JSB gave us clarity, structure, and confidence in our next business move.”
            </p>
            <div style={{ marginTop: "20px" }}>
              <strong>Client Name</strong>
              <p style={{ margin: 0, color: "var(--color-text-muted)" }}>
                Founder, Detroit Small Business
              </p>
            </div>
          </div>

          <div
            style={{
              background: "var(--color-surface-elevated)",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "24px",
            }}
          >
            <div style={{ fontSize: "40px", fontWeight: 700, color: "var(--color-accent)" }}>
              40+
            </div>
            <p style={{ fontWeight: 600, marginBottom: "8px" }}>Years of Combined Experience</p>
            <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
              Experienced leadership across operations, finance, and business strategy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}