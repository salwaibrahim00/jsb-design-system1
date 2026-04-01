export default function Breadcrumb() {
  return (
    <section
      style={{
        padding: "24px 24px 0 24px",
        background: "var(--color-background)",
        color: "var(--color-text-primary)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <nav
          aria-label="Breadcrumb"
          style={{
            fontSize: "14px",
            color: "var(--color-text-muted)",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            alignItems: "center",
          }}
        >
          <a href="#hero">Home</a>
          <span>/</span>
          <a href="#colors">Design System</a>
          <span>/</span>
          <span style={{ color: "var(--color-text-primary)", fontWeight: 600 }}>
            Component Library
          </span>
        </nav>
      </div>
    </section>
  );
}