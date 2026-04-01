"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = {
    color: "white",
    textDecoration: "none",
  } as const;

  return (
    <nav
      style={{
        width: "100%",
        padding: "20px 24px",
        background: "black",
        color: "white",
        borderBottom: "1px solid #222",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div style={{ fontWeight: "bold", color: "#F2C94C", letterSpacing: "1px" }}>
            JSB
          </div>

          <div
            className="desktop-nav"
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <a href="#hero" style={navLinkStyle}>Home</a>
            <a href="#colors" style={{ color: "#cfcfcf", textDecoration: "none" }}>Colors</a>
            <a href="#type" style={{ color: "#cfcfcf", textDecoration: "none" }}>Typography</a>
            <a href="#buttons" style={{ color: "#cfcfcf", textDecoration: "none" }}>Buttons</a>
            <a href="#cards" style={{ color: "#cfcfcf", textDecoration: "none" }}>Cards</a>
            <a href="#forms" style={{ color: "#cfcfcf", textDecoration: "none" }}>Forms</a>

            <button
              style={{
                background: "#F2C94C",
                color: "black",
                border: "none",
                padding: "10px 16px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Book Call
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              background: "transparent",
              color: "white",
              border: "1px solid #333",
              padding: "10px 12px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div
            style={{
              marginTop: "16px",
              padding: "16px",
              border: "1px solid #222",
              borderRadius: "12px",
              background: "#111",
              display: "grid",
              gap: "14px",
            }}
          >
            <a href="#hero" style={navLinkStyle} onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#colors" style={navLinkStyle} onClick={() => setMenuOpen(false)}>Colors</a>
            <a href="#type" style={navLinkStyle} onClick={() => setMenuOpen(false)}>Typography</a>
            <a href="#buttons" style={navLinkStyle} onClick={() => setMenuOpen(false)}>Buttons</a>
            <a href="#cards" style={navLinkStyle} onClick={() => setMenuOpen(false)}>Cards</a>
            <a href="#forms" style={navLinkStyle} onClick={() => setMenuOpen(false)}>Forms</a>

            <button
              style={{
                background: "#F2C94C",
                color: "black",
                border: "none",
                padding: "12px 16px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Book Call
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}