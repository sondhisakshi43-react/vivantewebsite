import React from "react";

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: "#1a1a1a",
      color: "#fff",
      padding: "60px 5%",
      marginTop: "80px",
      borderTop: "1px solid #333"
    }}>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "40px"
      }}>
        {/* Brand Section */}
        <div style={{ flex: "1", minWidth: "250px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#c5a059", margin: "0 0 20px 0" }}>
            VIVANTE ESTATES
          </h2>
          <p style={{ fontSize: "14px", color: "#aaa", lineHeight: "1.6" }}>
            Art of Living, Redefined. Providing the most luxurious and handpicked 
            sanctuaries for your ultimate escape.
          </p>
        </div>

        {/* Quick Links */}
        <div style={{ flex: "1", minWidth: "150px" }}>
          <h4 style={{ marginBottom: "20px", color: "#fff" }}>Destinations</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "14px", color: "#aaa" }}>
            <li style={{ marginBottom: "10px" }}>Srinagar</li>
            <li style={{ marginBottom: "10px" }}>Lonavala</li>
            <li style={{ marginBottom: "10px" }}>Goa</li>
            <li style={{ marginBottom: "10px" }}>Alibaug</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div style={{ flex: "1", minWidth: "200px" }}>
          <h4 style={{ marginBottom: "20px", color: "#fff" }}>Contact Us</h4>
          <p style={{ fontSize: "14px", color: "#aaa" }}>Email: concierge@vivante.com</p>
          <p style={{ fontSize: "14px", color: "#aaa" }}>Phone: +91 98765 43210</p>
        </div>
      </div>

      <div style={{
        textAlign: "center",
        marginTop: "50px",
        paddingTop: "20px",
        borderTop: "1px solid #333",
        fontSize: "12px",
        color: "#666"
      }}>
        © 2026 Vivante Estates. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;