import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: "#f1f5f9",
      color: "#666",
      padding: "clamp(40px, 8vw, 60px) 0",
      textAlign: "center",
      borderTop: "1px solid #e2e8f0"
    }}>
      <div className="container">
        <div style={{
          fontSize: "var(--fs-2xl)",
          fontWeight: "900",
          color: "var(--primary)",
          fontStyle: "italic",
          marginBottom: "15px"
        }}>
          GenZ BD Shop
        </div>
        <nav style={{ 
          display: "flex", 
          justifyContent: "center", 
          gap: "clamp(15px, 4vw, 30px)", 
          flexWrap: "wrap",
          marginBottom: "20px", 
          fontWeight: "500",
          padding: "0 10px",
          fontSize: "var(--fs-sm)"
        }}>
          <a href="#" style={{ color: "#444", whiteSpace: "nowrap" }}>রিফান্ড পলিসি</a>
          <a href="#" style={{ color: "#444", whiteSpace: "nowrap" }}>প্রাইভেসি পলিসি</a>
          <a href="#" style={{ color: "#444", whiteSpace: "nowrap" }}>শর্তাবলী</a>
        </nav>
        <p style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
          © ২০২৫ GenZ BD Shop. সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
};

export default Footer;
