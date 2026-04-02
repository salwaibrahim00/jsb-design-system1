"use client";
import { useState } from "react";

const headingItems = [
  { category: "Display",   size: "48px", weight: 700, font: "var(--font-heading)", sample: "Strategic business guidance",                          intent: "Commands authority. Used for hero statements that must stop the reader.",       token: "--text-display" },
  { category: "Heading 1", size: "36px", weight: 700, font: "var(--font-heading)", sample: "Professional advisory built on trust",                  intent: "Anchors sections. Creates a clear entry point for the reader's eye.",           token: "--text-h1" },
  { category: "Heading 2", size: "28px", weight: 700, font: "var(--font-heading)", sample: "A stronger visual hierarchy",                           intent: "Structures content. Signals a shift in topic without breaking flow.",           token: "--text-h2" },
  { category: "Heading 3", size: "22px", weight: 700, font: "var(--font-heading)", sample: "Readable section titles",                               intent: "Organizes detail. Keeps content scannable at a granular level.",                token: "--text-h3" },
];

const bodyItems = [
  { category: "Body Large", size: "20px", weight: 400, font: "var(--font-body)", sample: "Clear supporting text for key messaging that earns reader trust.", intent: "Builds rapport. Used for introductions and hero support copy.",                 token: "--text-body-lg" },
  { category: "Body",       size: "16px", weight: 400, font: "var(--font-body)", sample: "Standard reading size for paragraphs, labels, and interface copy.", intent: "The workhorse. Optimized for long-form reading and comprehension.",           token: "--text-body" },
  { category: "Small",      size: "14px", weight: 400, font: "var(--font-body)", sample: "Helpful secondary text and supporting labels.",                     intent: "Supports without competing. Keeps UI clean and scannable.",                   token: "--text-sm" },
  { category: "Caption",    size: "12px", weight: 400, font: "var(--font-body)", sample: "Muted captions and metadata.",                                      intent: "Whispers context. Used for timestamps, helper text, and footnotes.",         token: "--text-caption" },
];

// ✅ useState hover instead of DOM manipulation
function TypeRow({
  item,
  index,
  total,
  accent,
}: {
  item: typeof headingItems[0];
  index: number;
  total: number;
  accent: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "160px 1fr 140px",
        gap: "24px",
        padding: "24px 28px",
        alignItems: "center",
        borderBottom: index !== total - 1 ? "1px solid rgba(20,34,53,0.07)" : "none",
        background: hovered ? "rgba(10,26,51,0.02)" : "transparent",
        transition: "background 0.2s",
      }}
    >
      {/* Left: meta */}
      <div>
        <div style={{
          fontSize: "13px",
          fontWeight: 700,
          color: accent ? "#0A1A33" : "#374151",
          marginBottom: "4px",
          fontFamily: "var(--font-body)",
        }}>
          {item.category}
        </div>
        <div style={{
          fontSize: "11px",
          color: "#9ca3af",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          fontFamily: "var(--font-body)",
        }}>
          {item.size} · {item.weight === 700 ? "Bold" : "Regular"}
        </div>
        <div style={{
          marginTop: "8px",
          display: "inline-block",
          background: accent ? "rgba(10,26,51,0.07)" : "rgba(107,114,128,0.08)",
          borderRadius: "4px",
          padding: "2px 8px",
          fontSize: "11px",
          color: accent ? "#0A1A33" : "#6b7280",
          fontFamily: "monospace",
        }}>
          {item.token}
        </div>
      </div>

      {/* Center: live sample + intent */}
      <div>
        <div style={{
          fontSize: item.size,
          fontWeight: item.weight,
          fontFamily: item.font,
          lineHeight: parseInt(item.size) >= 28 ? 1.15 : 1.5,
          letterSpacing: parseInt(item.size) >= 28 ? "-0.02em" : "0em",
          color: "#0A1A33",
          marginBottom: "10px",
        }}>
          {item.sample}
        </div>
        <p style={{
          margin: 0,
          fontSize: "13px",
          lineHeight: 1.7,
          color: "#6b7280",
          fontFamily: "var(--font-body)",
          fontStyle: "italic",
        }}>
          {item.intent}
        </p>
      </div>

      {/* Right: font family tag */}
      <div style={{ textAlign: "right" }}>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          background: accent ? "#0A1A33" : "#f3f4f6",
          color: accent ? "#F2C94C" : "#374151",
          borderRadius: "20px",
          padding: "6px 12px",
          fontSize: "12px",
          fontWeight: 600,
          fontFamily: "var(--font-body)",
        }}>
          {accent ? "Merriweather" : "Lato"}
        </div>
      </div>
    </div>
  );
}

export default function Typography() {
  return (
    <section style={{ padding: "96px 24px", background: "#faf8f3" }}>
      {/* ✅ maxWidth fixed to 960px */}
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "56px" }}>
          <p style={{
            fontSize: "11px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--color-accent)", // ✅ accessible contrast
            fontWeight: 700,
            margin: "0 0 14px 0",
            fontFamily: "var(--font-body)",
          }}>
            Typography System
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
            Two fonts. One voice. Built for trust.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            <strong style={{ color: "#0A1A33", fontWeight: 600 }}>Merriweather</strong> carries authority in headings.{" "}
            <strong style={{ color: "#0A1A33", fontWeight: 600 }}>Lato</strong> keeps body copy clean and readable.
            Together they create a system that feels premium without being cold.
          </p>
        </div>

        {/* Font pairing preview */}
        <div style={{
          background: "#0A1A33",
          borderRadius: "20px",
          padding: "48px",
          marginBottom: "40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
        }}>
          <div>
            <div style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#F2C94C",
              fontWeight: 700,
              marginBottom: "16px",
              fontFamily: "var(--font-body)",
            }}>
              Merriweather — Headings
            </div>
            <div style={{
              fontFamily: "var(--font-heading)",
              fontSize: "28px",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}>
              Trusted by leaders who build for the long term.
            </div>
          </div>
          <div>
            <div style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#F2C94C",
              fontWeight: 700,
              marginBottom: "16px",
              fontFamily: "var(--font-body)",
            }}>
              Lato — Body
            </div>
            <div style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.8,
            }}>
              Our work is grounded in decades of experience across industries.
              We bring clarity to complex decisions and help organizations move
              forward with confidence — even in uncertain conditions.
            </div>
          </div>
        </div>

        {/* Heading scale */}
        <div style={{ marginBottom: "12px" }}>
          <div style={{
            fontSize: "11px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9ca3af",
            fontWeight: 700,
            padding: "0 0 12px 28px",
            fontFamily: "var(--font-body)",
          }}>
            Heading Scale — Merriweather
          </div>
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(16,35,63,0.05)",
          }}>
            {headingItems.map((item, i) => (
              <TypeRow key={item.token} item={item} index={i} total={headingItems.length} accent={true} />
            ))}
          </div>
        </div>

        {/* Body scale */}
        <div style={{ marginTop: "32px" }}>
          <div style={{
            fontSize: "11px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#9ca3af",
            fontWeight: 700,
            padding: "0 0 12px 28px",
            fontFamily: "var(--font-body)",
          }}>
            Body Scale — Lato
          </div>
          <div style={{
            background: "white",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(16,35,63,0.05)",
          }}>
            {bodyItems.map((item, i) => (
              <TypeRow key={item.token} item={item} index={i} total={bodyItems.length} accent={false} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}