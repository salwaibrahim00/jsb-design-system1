"use client";

export default function Typography() {
  const items = [
    {
      category: "Display",
      token: "text-5xl",
      size: "48px",
      sample: "Strategic business guidance",
      description: "Used for hero messaging and major brand statements.",
      fontWeight: 600,
    },
    {
      category: "Heading 1",
      token: "text-4xl",
      size: "36px",
      sample: "Professional advisory built on trust",
      description: "Used for primary section headings.",
      fontWeight: 600,
    },
    {
      category: "Heading 2",
      token: "text-3xl",
      size: "28px",
      sample: "A stronger visual hierarchy",
      description: "Used for subsection structure and emphasis.",
      fontWeight: 600,
    },
    {
      category: "Heading 3",
      token: "text-2xl",
      size: "22px",
      sample: "Readable section titles",
      description: "Used for smaller content groups and supporting headings.",
      fontWeight: 600,
    },
    {
      category: "Large Body",
      token: "text-xl",
      size: "20px",
      sample: "Clear supporting text for key messaging.",
      description: "Used for hero support copy and key introductions.",
      fontWeight: 400,
    },
    {
      category: "Body Large",
      token: "text-lg",
      size: "18px",
      sample: "Useful for introductions and hero copy.",
      description: "Used for emphasized body text and introductions.",
      fontWeight: 400,
    },
    {
      category: "Body",
      token: "text-base",
      size: "16px",
      sample: "Standard reading size for most content.",
      description: "Used for paragraphs, labels, and interface copy.",
      fontWeight: 400,
    },
    {
      category: "Small",
      token: "text-sm",
      size: "14px",
      sample: "Helpful secondary text and labels.",
      description: "Used for support text, labels, and interface details.",
      fontWeight: 400,
    },
    {
      category: "Caption",
      token: "text-xs",
      size: "12px",
      sample: "Muted captions and metadata.",
      description: "Used for metadata, helper notes, and captions.",
      fontWeight: 400,
    },
  ];

  return (
    <section
      id="type"
      style={{
        padding: "96px 24px",
        background: "#faf8f3",
        color: "var(--color-text-primary)",
      }}
    >
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
        <div style={{ marginBottom: "48px" }}>
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              fontWeight: 700,
              margin: "0 0 14px 0",
            }}
          >
            Typography System
          </p>

          <h2
            style={{
              fontSize: "42px",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontWeight: 600,
              margin: "0 0 16px 0",
              maxWidth: "760px",
            }}
          >
            Clear, calm typography built for credibility and readability.
          </h2>

          <p
            style={{
              fontSize: "18px",
              lineHeight: 1.75,
              color: "var(--color-text-secondary)",
              maxWidth: "720px",
              margin: 0,
            }}
          >
            This scale is designed to feel structured and premium. Larger text
            styles create authority, while restrained body styles keep content
            readable and focused.
          </p>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.72)",
            border: "1px solid rgba(20,34,53,0.08)",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 10px 40px rgba(16, 35, 63, 0.05)",
            backdropFilter: "blur(8px)",
          }}
        >
          {items.map((item, index) => (
            <div
              key={item.token}
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr 100px",
                gap: "28px",
                padding: "34px 32px",
                alignItems: "start",
                borderBottom:
                  index !== items.length - 1
                    ? "1px solid rgba(20,34,53,0.08)"
                    : "none",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--color-text-primary)",
                    marginBottom: "6px",
                  }}
                >
                  {item.category}
                </div>

                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--color-text-muted)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {item.token}
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: item.size,
                    lineHeight: parseInt(item.size) >= 28 ? 1.15 : 1.45,
                    fontWeight: item.fontWeight,
                    letterSpacing: parseInt(item.size) >= 28 ? "-0.03em" : "0em",
                    color:
                      parseInt(item.size) >= 28
                        ? "#1b2b44"
                        : "var(--color-text-primary)",
                    marginBottom: "12px",
                  }}
                >
                  {item.sample}
                </div>

                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    lineHeight: 1.75,
                    color: "var(--color-text-secondary)",
                    maxWidth: "640px",
                  }}
                >
                  {item.description}
                </p>
              </div>

              <div
                style={{
                  textAlign: "right",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--color-text-muted)",
                  letterSpacing: "0.03em",
                  paddingTop: "6px",
                  whiteSpace: "nowrap",
                }}
              >
                {item.size}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}