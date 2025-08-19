import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "#1e293b", // slate-800
        color: "#fff",
        padding: "20px",
        marginTop: "40px",
        textAlign: "center",
      }}
      className="fixed bottom-0 left-0 right-0"
    >
      <div
        style={{ marginBottom: "10px", fontWeight: "bold", fontSize: "18px" }}
      >
        MyCompany
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginBottom: "10px",
        }}
      >
        <a href="/about" style={{ color: "#38bdf8", textDecoration: "none" }}>
          About Us
        </a>
        <a
          href="/services"
          style={{ color: "#38bdf8", textDecoration: "none" }}
        >
          Services
        </a>
        <a href="/contact" style={{ color: "#38bdf8", textDecoration: "none" }}>
          Contact
        </a>
      </div>

      <div style={{ fontSize: "14px", color: "#cbd5e1" }}>
        © {new Date().getFullYear()} MyCompany. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
