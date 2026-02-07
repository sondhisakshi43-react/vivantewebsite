import React from 'react';

function StayCard({ stay }) {
  return (
    <div style={{
      backgroundColor: "#fff",
      borderRadius: "4px", // Lohono uses sharp or very slightly rounded corners
      overflow: "hidden",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
      textAlign: "left"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-5px)";
      e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.08)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    }}
    >
      {/* Image Container */}
      <div style={{ width: "100%", height: "240px", overflow: "hidden" }}>
        <img 
          src={stay.image} 
          alt={stay.name} 
          style={{ 
            width: "100%", 
            height: "100%", 
            objectFit: "cover",
            transition: "transform 0.5s ease" 
          }}
          onMouseEnter={(e) => e.target.style.transform = "scale(1.1)"}
          onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
        />
      </div>

      {/* Content Section */}
      <div style={{ padding: "20px 10px" }}>
        <p style={{ 
          fontSize: "12px", 
          textTransform: "uppercase", 
          letterSpacing: "1.5px", 
          color: "#888",
          marginBottom: "8px" 
        }}>
          {stay.location}
        </p>
        
        <h3 style={{ 
          fontSize: "18px", 
          fontWeight: "400", 
          color: "#222", 
          margin: "0 0 10px 0",
          fontFamily: "'Playfair Display', serif" 
        }}>
          {stay.name}
        </h3>

        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          borderTop: "1px solid #eee",
          paddingTop: "15px"
        }}>
          <p style={{ margin: 0, fontSize: "14px", color: "#444" }}>
            <strong>₹{stay.price}</strong> / night
          </p>
          <span style={{ fontSize: "12px", color: "#666" }}>
            ★ {stay.rating || "4.8"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default StayCard;