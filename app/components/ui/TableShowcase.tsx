"use client";
import { useState } from "react";

const badgeStyle = (color: string, bg: string): React.CSSProperties => ({
  display: "inline-flex",
  alignItems: "center",
  gap: "5px",
  padding: "4px 10px",
  borderRadius: "999px",
  fontSize: "12px",
  fontWeight: 700,
  fontFamily: "var(--font-body)",
  color,
  background: bg,
  whiteSpace: "nowrap",
});

const statusMap: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  active:  { label: "Active",    color: "#2f7a51", bg: "#dff5e8", dot: "#4ade80" },
  pending: { label: "Pending",   color: "#9a6a00", bg: "#fff3d6", dot: "#fbbf24" },
  review:  { label: "In Review", color: "#3b82f6", bg: "#dbeafe", dot: "#93c5fd" },
  closed:  { label: "Closed",    color: "#6b7280", bg: "#f3f4f6", dot: "#d1d5db" },
};

const clients = [
  { name: "Marcus T.", company: "Detroit Manufacturing Co.", service: "Financial Readiness",  status: "active",  value: "$12,400", date: "Mar 28, 2025" },
  { name: "Denise R.", company: "Midwest Retail Group",      service: "Growth Strategy",      status: "pending", value: "$8,200",  date: "Apr 2, 2025"  },
  { name: "James O.",  company: "Founders Capital LLC",      service: "Operations Consulting",status: "review",  value: "$19,750", date: "Mar 15, 2025" },
  { name: "Priya S.",  company: "Elevation HR Solutions",    service: "HR Consulting",         status: "active",  value: "$6,800",  date: "Apr 5, 2025"  },
  { name: "Tariq W.",  company: "Northside Ventures",        service: "Business Advisory",     status: "closed",  value: "$22,000", date: "Feb 20, 2025" },
];

const comparisonRows = [
  { name: "Financial Readiness",   vals: [true,  true,  false] },
  { name: "Operations Consulting", vals: [false, true,  true]  },
  { name: "Growth Strategy",       vals: [true,  true,  true]  },
  { name: "HR Consulting",         vals: [false, true,  true]  },
  { name: "Board Advisory",        vals: [false, false, true]  },
];

const tokenRows = [
  { token: "--space-4",  value: "16px", usage: "Default component padding" },
  { token: "--space-6",  value: "24px", usage: "Card internal spacing" },
  { token: "--space-8",  value: "32px", usage: "Section grouping" },
  { token: "--space-16", value: "64px", usage: "Major section separation" },
];

type SortKey = "name" | "service" | "value" | "date";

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

function SortIcon({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={active ? "#0A1A33" : "#d1d5db"} strokeWidth="2.5">
      {dir === "asc" || !active
        ? <polyline points="18 15 12 9 6 15" />
        : <polyline points="6 9 12 15 18 9" />}
    </svg>
  );
}

// ✅ useState hover for comparison rows
function ComparisonRow({ row, isLast, thStyle, tdStyle }: {
  row: { name: string; vals: boolean[] };
  isLast: boolean;
  thStyle: React.CSSProperties;
  tdStyle: React.CSSProperties;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <tr
      style={{ background: hovered ? "#f9fafb" : "white", transition: "background 0.15s" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <td style={{ ...tdStyle, fontWeight: 600, color: "#0A1A33", borderBottom: isLast ? "none" : tdStyle.borderBottom }}>
        {row.name}
      </td>
      {row.vals.map((v, vi) => (
        <td key={vi} style={{ ...tdStyle, textAlign: "center", borderBottom: isLast ? "none" : tdStyle.borderBottom }}>
          {v ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2f7a51" strokeWidth="2.5" style={{ margin: "0 auto", display: "block" }}>
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2" style={{ margin: "0 auto", display: "block" }}>
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          )}
        </td>
      ))}
    </tr>
  );
}

// ✅ useState hover for token rows
function TokenRow({ row, isLast, tdStyle }: {
  row: { token: string; value: string; usage: string };
  isLast: boolean;
  tdStyle: React.CSSProperties;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <tr
      style={{ background: hovered ? "#f9fafb" : "white", transition: "background 0.15s" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <td style={{ ...tdStyle, borderBottom: isLast ? "none" : tdStyle.borderBottom }}>
        <code style={{ fontFamily: "monospace", fontSize: "13px", background: "#f3f4f6", padding: "3px 8px", borderRadius: "5px", color: "#0A1A33" }}>
          {row.token}
        </code>
      </td>
      <td style={{ ...tdStyle, fontWeight: 700, color: "#0A1A33", borderBottom: isLast ? "none" : tdStyle.borderBottom }}>
        {row.value}
      </td>
      <td style={{ ...tdStyle, color: "#6b7280", borderBottom: isLast ? "none" : tdStyle.borderBottom }}>
        {row.usage}
      </td>
    </tr>
  );
}

export default function TableShowcase() {
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const sorted = [...clients].sort((a, b) => {
    const av = a[sortKey]; const bv = b[sortKey];
    return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const thStyle: React.CSSProperties = {
    textAlign: "left",
    padding: "14px 20px",
    fontSize: "11px",
    letterSpacing: "0.09em",
    textTransform: "uppercase",
    fontWeight: 700,
    color: "#9ca3af",
    fontFamily: "var(--font-body)",
    borderBottom: "1px solid rgba(20,34,53,0.08)",
    background: "#fafafa",
    whiteSpace: "nowrap",
    cursor: "pointer",
    userSelect: "none",
  };

  const tdStyle: React.CSSProperties = {
    padding: "16px 20px",
    fontSize: "14px",
    fontFamily: "var(--font-body)",
    color: "#374151",
    borderBottom: "1px solid rgba(20,34,53,0.06)",
  };

  return (
    <section style={{ padding: "96px 24px", background: "linear-gradient(to bottom, #fcfaf6, #ffffff)" }}>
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
            Data Display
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
            Tables make data scannable. Every column earns its place.
          </h2>
          <p style={{
            fontSize: "18px",
            lineHeight: 1.75,
            color: "#6b7280",
            maxWidth: "640px",
            margin: 0,
            fontFamily: "var(--font-body)",
          }}>
            A well-structured table is faster than a paragraph. Column order,
            row density, and status visibility all affect how quickly a user
            finds what they need.
          </p>
        </div>

        {/* Data Table */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="Data Table — Sortable"
            intent="Click any column header to sort. Status badges give instant visual context without reading every row."
          />
          <div style={{ overflowX: "auto", background: "white", border: "1px solid rgba(20,34,53,0.08)", borderRadius: "16px", boxShadow: "0 2px 12px rgba(16,35,63,0.04)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px", fontFamily: "var(--font-body)" }}>
              <thead>
                <tr>
                  {([
                    { key: "name",    label: "Client" },
                    { key: "service", label: "Service" },
                    { key: null,      label: "Status" },
                    { key: "value",   label: "Value" },
                    { key: "date",    label: "Date" },
                  ] as { key: SortKey | null; label: string }[]).map((col) => (
                    <th
                      key={col.label}
                      style={{ ...thStyle, cursor: col.key ? "pointer" : "default" }}
                      onClick={() => col.key && toggleSort(col.key)}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        {col.label}
                        {col.key && <SortIcon active={sortKey === col.key} dir={sortDir} />}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((row) => {
                  const status = statusMap[row.status];
                  const hovered = hoveredRow === row.name;
                  return (
                    <tr
                      key={row.name}
                      style={{ background: hovered ? "#f9fafb" : "white", transition: "background 0.15s", cursor: "pointer" }}
                      onMouseEnter={() => setHoveredRow(row.name)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td style={tdStyle}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{
                            width: "32px", height: "32px", borderRadius: "50%",
                            background: "#0A1A33", color: "#F2C94C",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "11px", fontWeight: 700, flexShrink: 0,
                          }}>
                            {row.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: "#0A1A33", fontSize: "14px" }}>{row.name}</div>
                            <div style={{ fontSize: "12px", color: "#9ca3af" }}>{row.company}</div>
                          </div>
                        </div>
                      </td>
                      <td style={tdStyle}>{row.service}</td>
                      <td style={tdStyle}>
                        <span style={badgeStyle(status.color, status.bg)}>
                          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: status.dot, display: "inline-block", flexShrink: 0 }} />
                          {status.label}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: "#0A1A33" }}>{row.value}</td>
                      <td style={{ ...tdStyle, color: "#9ca3af" }}>{row.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: "10px", fontSize: "12px", color: "#9ca3af", fontFamily: "var(--font-body)", paddingLeft: "4px" }}>
            {clients.length} records · Click a column header to sort
          </div>
        </div>

        {/* Comparison Table */}
        <div style={{ marginBottom: "48px" }}>
          <SectionLabel
            label="Comparison Table"
            intent="Used when users need to evaluate options side by side. Keep columns under 5 and rows under 8."
          />
          <div style={{ overflowX: "auto", background: "white", border: "1px solid rgba(20,34,53,0.08)", borderRadius: "16px", boxShadow: "0 2px 12px rgba(16,35,63,0.04)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px" }}>
              <thead>
                <tr>
                  <th style={{ ...thStyle, width: "180px" }}>Service</th>
                  {["Startups", "SMBs", "Enterprises"].map((tier) => (
                    <th key={tier} style={{ ...thStyle, textAlign: "center" }}>{tier}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <ComparisonRow
                    key={row.name}
                    row={row}
                    isLast={i === comparisonRows.length - 1}
                    thStyle={thStyle}
                    tdStyle={tdStyle}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Minimal Table */}
        <div>
          <SectionLabel
            label="Minimal Table"
            intent="For low-density reference data. No borders, maximum whitespace — lets the content breathe."
          />
          <div style={{ background: "white", border: "1px solid rgba(20,34,53,0.08)", borderRadius: "16px", boxShadow: "0 2px 12px rgba(16,35,63,0.04)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={thStyle}>Token</th>
                  <th style={thStyle}>Value</th>
                  <th style={thStyle}>Usage</th>
                </tr>
              </thead>
              <tbody>
                {tokenRows.map((row, i) => (
                  <TokenRow
                    key={row.token}
                    row={row}
                    isLast={i === tokenRows.length - 1}
                    tdStyle={tdStyle}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}