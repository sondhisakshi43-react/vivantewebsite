import React from 'react';

// --- LUXURY LOGO COMPONENT ---
const LuxuryLogo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
    <svg width="35" height="35" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 10L15 45H25V85H45V65H55V85H75V45H85L50 10Z" fill="#c5a059" />
      <path d="M50 5L10 45L50 85L90 45L50 5Z" stroke="#c5a059" strokeWidth="2" fill="none" />
    </svg>
    <div style={{ lineHeight: "1" }}>
      <span style={{ fontSize: "18px", fontWeight: "800", color: "#1a1a1a", letterSpacing: "1.5px", display: "block" }}>VIVANTE</span>
      <span style={{ fontSize: "8px", fontWeight: "600", color: "#c5a059", letterSpacing: "3px" }}>ESTATES</span>
    </div>
  </div>
);

function Navbar() {
  // Click handler check karne ke liye
  const handleClick = (name) => {
    alert(name + " clicked!");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 5%",
      height: "80px",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #eee",
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      zIndex: 10000,
      boxSizing: "border-box",
    }}>
      {/* 1. Logo (Integrated Vivante Design) */}
      <div onClick={() => handleClick("Home")}>
        <LuxuryLogo />
      </div>

      {/* 2. Menu Links */}
      <ul style={{
        display: "flex",
        listStyle: "none",
        gap: "30px",
        fontSize: "13px",
        margin: 0,
        padding: 0,
      }}>
        {["Destinations", "Collections", "Contact"].map((item) => (
          <li 
            key={item}
            onClick={() => handleClick(item)}
            style={{ 
              cursor: "pointer", 
              padding: "10px", 
              pointerEvents: "auto", 
              position: "relative",
              zIndex: 10001,
              fontWeight: "500",
              textTransform: "uppercase",
              color: "#000",
              transition: "color 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.color = "#c5a059"}
            onMouseLeave={(e) => e.target.style.color = "#000"}
          >
            {item}
          </li>
        ))}
      </ul>

      {/* 3. Button */}
      <button 
        onClick={() => handleClick("Book Now")}
        style={{
          padding: "10px 25px",
          backgroundColor: "#000",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
          position: "relative",
          zIndex: 10002,
          pointerEvents: "auto",
          letterSpacing: "1px"
        }}
      >
        BOOK NOW
      </button>
    </nav>
  );
}

export default Navbar;