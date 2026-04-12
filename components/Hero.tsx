import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section>
      <div className="container" style={{ paddingBottom: "clamp(20px, 5vw, 40px)", paddingTop: "clamp(10px, 3vw, 20px)" }}>
        {/* Red Headline Box */}
        <h1 className="section-title-box">
          আপনার রান্নাঘরের কাজকে সহজ ও দ্রুত করুন প্রিমিয়াম &apos;Deen Push Chopper&apos; দিয়ে
        </h1>
        
        <p style={{ 
          textAlign: "center", 
          fontSize: "var(--fs-lg)", 
          fontWeight: "600", 
          marginBottom: "min(30px, 5vw)",
          color: "#444",
          lineHeight: "1.4"
        }}>
          মাছ, মাংস, সবজি সব কিছু চপ করা হবে এখন নিমিষেই। সময় বাঁচান, রান্নাকে করুন আনন্দময়।
        </p>

        {/* Hero Image Container */}
        <div style={{ 
          position: "relative", 
          maxWidth: "900px", 
          margin: "0 auto",
          borderRadius: "clamp(8px, 2vw, 15px)",
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0,0,0,0.12)"
        }}>
          <Image 
            src="/hero.jpg" 
            alt="Deen Push Chopper"
            width={900}
            height={600}
            priority
            style={{ width: "100%", height: "auto", display: "block" }}
          />
          
          {/* Best Quality Badge */}
          <div style={{
            position: "absolute",
            bottom: "clamp(10px, 3vw, 20px)",
            right: "clamp(10px, 3vw, 20px)",
            background: "var(--primary)",
            color: "white",
            padding: "clamp(6px, 1.5vw, 10px) clamp(12px, 3vw, 20px)",
            borderRadius: "50px",
            fontWeight: "bold",
            fontSize: "var(--fs-sm)",
            transform: "rotate(-5deg)",
            boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            border: "1.5px dashed white",
            zIndex: 5
          }}>
            BEST QUALITY
          </div>
        </div>

        {/* Order Button */}
        <div style={{ textAlign: "center", marginTop: "clamp(30px, 6vw, 50px)" }}>
          <a href="#order" className="btn-primary" style={{ textDecoration: "none" }}>
            অর্ডার করতে চাই
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
