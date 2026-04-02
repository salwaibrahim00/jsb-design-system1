"use client";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Sidebar() {
  const links = [
    { label: "Colors", id: "colors" },
    { label: "Typography", id: "type" },
    { label: "Spacing", id: "spacing" },
    { label: "Badges", id: "badges" },
    { label: "Buttons", id: "buttons" },
    { label: "Cards", id: "cards" },
    { label: "Forms", id: "forms" },
    { label: "Alerts", id: "alerts" },
    { label: "Tables", id: "tables" },
    { label: "Modals", id: "modals" },
    { label: "Toasts", id: "toasts" },
  ];

  return (
    <aside style={{
      width: "260px",
      minWidth: "260px",
      height: "100vh",
      position: "sticky",
      top: 0,
      background: "#fff",
      borderRight: "1px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "24px 20px 20px",
        borderBottom: "1px solid #e5e7eb",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px", height: "40px",
            background: "#0A1A33",
            borderRadius: "8px",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#F2C94C", fontWeight: "bold", fontSize: "14px", letterSpacing: "0.5px",
          }}>
            JSB
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: "14px", color: "#0A1A33", fontFamily: "var(--font-body)" }}>
              JSB Design System
            </div>
            <div style={{ fontSize: "12px", color: "#6b7280", fontFamily: "var(--font-body)" }}>
              Business Solutions Group
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{
        padding: "16px 12px",
        flex: 1,
        overflowY: "auto",
        minHeight: 0,
      }}>
        {/* Overview */}
        <button
          onClick={() => scrollTo("hero")}
          style={{
            width: "100%",
            background: "#0A1A33",
            borderRadius: "8px",
            marginBottom: "16px",
            padding: "10px 14px",
            color: "#F2C94C",
            fontWeight: 700,
            fontSize: "14px",
            fontFamily: "var(--font-body)",
            cursor: "pointer",
            border: "none",
            textAlign: "left",
          }}
        >
          Overview
        </button>

        {/* Links */}
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            style={{
              display: "block",
              width: "100%",
              padding: "10px 14px",
              borderRadius: "8px",
              color: "#374151",
              background: "transparent",
              border: "none",
              fontSize: "14px",
              fontFamily: "var(--font-body)",
              fontWeight: 500,
              marginBottom: "2px",
              textAlign: "left",
              cursor: "pointer",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f3f4f6")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div style={{
        padding: "12px 20px",
        borderTop: "1px solid #e5e7eb",
        fontSize: "12px",
        color: "#9ca3af",
        fontFamily: "var(--font-body)",
        flexShrink: 0,
      }}>
        v1.0.0 — JSB Design System
      </div>
    </aside>
  );
}