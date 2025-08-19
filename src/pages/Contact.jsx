import React from "react";

const Contact = () => {
  return (
    <div style={{ padding: "20px", maxWidth: "100%", margin: "0 auto" }}>
      <h1
        style={{ fontSize: "28px", marginBottom: "20px", textAlign: "center" }}
      >
        Contact Us
      </h1>

      {/* Contact Info */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginBottom: "40px",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h3>📍 Address</h3>
          <p>123 Main Street, New Delhi, India</p>
        </div>
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h3>📞 Phone</h3>
          <p>+91 98765 43210</p>
        </div>
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h3>✉️ Email</h3>
          <p>info@mycompany.com</p>
        </div>
      </div>

      {/* Google Map Embed */}
      <div
        style={{
          border: "2px solid #1e293b",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5405161768456!2d77.22950917550279!3d28.61393999183567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd35d6f93b27%3A0x2b9e5f1a8e6f9e92!2sConnaught%20Place%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: "0" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
