export default function Footer() {
  return (
    <footer
      style={{
        background: "#0A1A33",
        color: "white",
        padding: "60px 24px",
        marginTop: "80px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "40px",
        }}
      >
        {/* Brand */}
        <div>
          <h3 style={{ color: "#F2C94C" }}>
            JSB Business Solutions Group
          </h3>
          <p style={{ color: "#ccc", lineHeight: "1.6" }}>
            Helping entrepreneurs make better business decisions with
            real-world strategy and execution support.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4>Navigation</h4>
          <p>Home</p>
          <p>Services</p>
          <p>About</p>
          <p>Contact</p>
        </div>

        {/* Contact */}
        <div>
          <h4>Contact</h4>
          <p>Detroit, Michigan</p>
          <p>info@jsbbsg.com</p>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "40px",
          color: "#aaa",
        }}
      >
        © 2026 JSB Business Solutions Group
      </div>
    </footer>
  );
}