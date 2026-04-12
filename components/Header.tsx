import React from 'react';
import Image from 'next/image';

const Header = () => {
  return (
    <header style={{
      backgroundColor: "white",
      padding: "clamp(10px, 2vw, 15px) 0",
      borderBottom: "1px solid #eee",
      boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      <div className="container" style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
        <div style={{
          height: "clamp(40px, 8vw, 50px)",
          display: "flex",
          alignItems: "center",
          position: "relative",
          width: "clamp(120px, 20vw, 150px)"
        }}>
          <Image 
            src="/logo.png" 
            alt="GenZ BD Shop" 
            fill
            style={{ objectFit: "contain" }}
            priority
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
