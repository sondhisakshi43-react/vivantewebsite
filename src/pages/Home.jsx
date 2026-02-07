import React, { useState, useEffect, useRef } from "react";
import staysData from "../data/Stay";
import StayCard from "../components/StayCard";
import Footer from "../components/Footer";

// --- LUXURY LOGO COMPONENT ---
const LuxuryLogo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
    <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 10L15 45H25V85H45V65H55V85H75V45H85L50 10Z" fill="#c5a059" />
      <path d="M50 5L10 45L50 85L90 45L50 5Z" stroke="#c5a059" strokeWidth="2" fill="none" />
    </svg>
    <div style={{ lineHeight: "1" }}>
      <span style={{ fontSize: "22px", fontWeight: "800", color: "#1a1a1a", letterSpacing: "2px", display: "block" }}>VIVANTE</span>
      <span style={{ fontSize: "10px", fontWeight: "600", color: "#c5a059", letterSpacing: "4px" }}>ESTATES</span>
    </div>
  </div>
);

function Home() {
  const [search, setSearch] = useState("");
  const [stays, setStays] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [currentSlide, setCurrentSlide] = useState(0);

  const searchInputRef = useRef(null);

  const bgImages = [
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1500",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1500",
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1500",
    "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1500"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bgImages.length);
    }, 5000);

    const loadData = async () => {
      try {
        setLoading(true);
        // Requirement: Asynchronous API logic imitation
        await new Promise(resolve => setTimeout(resolve, 800));
        setStays(staysData || []);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    loadData();
    return () => clearInterval(timer);
  }, [bgImages.length]);

  const filteredStays = stays.filter((stay) =>
    stay.name.toLowerCase().includes(search.toLowerCase()) ||
    stay.location.toLowerCase().includes(search.toLowerCase())
  );

  const destinations = [
    { name: "South Goa", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500" },
    { name: "Goa", img: "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=500" },
    { name: "Srinagar", img: "https://images.pexels.com/photos/14352594/pexels-photo-14352594.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { name: "Mussoorie", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=500" },
    { name: "Lonavala", img: "https://images.pexels.com/photos/2335126/pexels-photo-2335126.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { name: "Coonoor", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500" },
    { name: "Alibaug", img: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=500" },
    { name: "Karjat", img: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=500" },
    { name: "Jim Corbett", img: "https://images.unsplash.com/photo-1581791538302-03537b9c97bf?w=500" }
  ];

  return (
    <div style={{ width: "100%", overflowX: "hidden", backgroundColor: "#fff" }}>
      
      {/* --- FLOATING HEADER WITH LOGO --- */}
      <nav style={{ 
        position: "fixed", top: 0, width: "100%", height: "80px", 
        backgroundColor: "rgba(255,255,255,0.95)", display: "flex", 
        alignItems: "center", padding: "0 5%", zIndex: 100, boxShadow: "0 2px 10px rgba(0,0,0,0.05)" 
      }}>
        <LuxuryLogo />
      </nav>

      {/* 1. HERO SECTION WITH CAROUSEL */}
      <div style={{ height: "75vh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "80px" }}>
        {bgImages.map((img, index) => (
          <div
            key={index}
            style={{
              position: "absolute",
              top: 0, left: 0, width: "100%", height: "100%",
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${img})`,
              backgroundSize: "cover", backgroundPosition: "center",
              opacity: currentSlide === index ? 1 : 0,
              transition: "opacity 1.5s ease-in-out",
              zIndex: currentSlide === index ? 1 : 0
            }}
          />
        ))}

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", color: "#fff", width: "90%" }}>
          <h1 style={{ fontSize: "52px", margin: "0", fontFamily: "'Playfair Display', serif", letterSpacing: "2px", textShadow: "2px 2px 10px rgba(0,0,0,0.3)" }}>VIVANTE ESTATES</h1>
          <p style={{ fontSize: "14px", letterSpacing: "5px", textTransform: "uppercase", margin: "10px 0 30px 0", opacity: 0.9 }}>Art of Living, Redefined</p>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search your dream villa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "18px 35px", width: "100%", maxWidth: "550px", borderRadius: "50px", border: "none", fontSize: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.3)", outline: "none"
            }}
          />
        </div>
      </div>

      {/* 2. STYLE LABELS */}
      <div style={{ padding: "50px 5%", textAlign: "center", borderBottom: "1px solid #f0f0f0" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px" }}>
          {["Fully Serviced Stays", "Personal Concierge", "Private Chef", "Curated Events", "Wellness"].map(item => (
            <span key={item} style={{ fontSize: "11px", letterSpacing: "2px", color: "#888", textTransform: "uppercase", fontWeight: "700" }}>• {item}</span>
          ))}
        </div>
      </div>

      {/* 3. POPULAR DESTINATIONS GRID */}
      <div style={{ padding: "60px 5%", backgroundColor: "#fcfcfc" }}>
        <h2 style={{ fontSize: "28px", fontFamily: "'Playfair Display', serif", marginBottom: "35px", textAlign: "center", color: "#1a1a1a" }}>Explore Popular Destinations</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
          {destinations.map((loc) => (
            <div 
              key={loc.name}
              onClick={() => setSearch(loc.name)}
              style={{ position: "relative", height: "180px", borderRadius: "15px", overflow: "hidden", cursor: "pointer", transition: "transform 0.3s" }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
            >
              <img src={loc.img} alt={loc.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <h3 style={{ color: "#fff", fontSize: "18px", fontWeight: "500", letterSpacing: "1px" }}>{loc.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. EXCLUSIVE VILLAS GRID */}
      <div style={{ padding: "80px 5%" }}>
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h2 style={{ fontSize: "36px", fontFamily: "'Playfair Display', serif", color: "#1a1a1a", marginBottom: "15px" }}>Our Exclusive Villas</h2>
          <div style={{ width: "80px", height: "3px", backgroundColor: "#c5a059", margin: "0 auto" }}></div>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "100px 0" }}><p style={{ letterSpacing: "3px", color: "#999" }}>LOADING LUXURY...</p></div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "40px" }}>
            {filteredStays.map((stay) => <StayCard key={stay.id} stay={stay} />)}
          </div>
        )}
      </div>

      {/* 5. BANNERS */}
      <div style={{ padding: "40px 5%" }}>
        {/* Banner 1: Loyalty */}
        <div style={{
          backgroundColor: "#111", borderRadius: "20px", overflow: "hidden", marginBottom: "50px",
          display: "flex", alignItems: "center", padding: "70px 8%",
          backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200')",
          backgroundSize: "cover", backgroundPosition: "center", color: "#fff", boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
        }}>
          <div style={{ maxWidth: "550px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: "300", letterSpacing: "3px", margin: 0, color: "#c5a059" }}>VIVANTE <span style={{ fontWeight: "700" }}>INFINITY</span></h3>
            <h2 style={{ fontSize: "42px", margin: "15px 0", fontFamily: "'Playfair Display', serif" }}>The Loyalty Program</h2>
            <p style={{ fontSize: "17px", color: "#ccc", marginBottom: "35px", lineHeight: "1.6" }}>Book your next dream villa to earn points and redeem exclusive deals on your next stay.</p>
            <button style={{ backgroundColor: "#b93c3c", color: "#fff", border: "none", padding: "16px 45px", borderRadius: "5px", cursor: "pointer", fontWeight: "700", letterSpacing: "1.5px", transition: "0.3s" }}>KNOW MORE</button>
          </div>
        </div>

        {/* Banner 2: Homeowner */}
        <div style={{
          backgroundColor: "#fff", borderRadius: "20px", border: "1px solid #f0f0f0", overflow: "hidden",
          display: "flex", alignItems: "center", padding: "70px 8%", boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          backgroundImage: "url('https://img.freepik.com/free-vector/modern-house-architecture-illustration_1268-15494.jpg?w=800')", 
          backgroundRepeat: "no-repeat", backgroundPosition: "right 5% center", backgroundSize: "40%"
        }}>
          <div style={{ maxWidth: "500px" }}>
            <h2 style={{ fontSize: "38px", color: "#1a1a1a", fontFamily: "'Playfair Display', serif", marginBottom: "20px" }}>Partner as a Homeowner</h2>
            <p style={{ fontSize: "18px", color: "#666", lineHeight: "1.6", marginBottom: "35px" }}>Register here to list your property with the world's finest estate managers.</p>
            <button style={{ backgroundColor: "#b93c3c", color: "#fff", border: "none", padding: "16px 45px", borderRadius: "5px", cursor: "pointer", fontWeight: "700", letterSpacing: "1px" }}>CONTACT US</button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;