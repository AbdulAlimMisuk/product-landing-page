"use client";

import React from 'react';
import Image from 'next/image';

const Features = () => {
  const benefits = [
    'ধারালো স্টেইনলেস স্টিল ব্লেড (৩ ও ৫ ব্লেড)',
    'বিদ্যুৎ খরচ ছাড়াই ব্যবহার উপযোগী',
    'সহজেই পরিষ্কার এবং স্টোর করা যায়',
    'পেঁয়াজ, আদা, রসুন এবং সবজি চপ করার জন্য সেরা',
    'ফুড গ্রেড প্লাস্টিক বডি',
    'অপ্রতিরোধ্য স্থায়িত্ব এবং কাজের গতি'
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: "var(--secondary)" }}>
      <div className="container">
        <div className="section-title-box">
          যে কারণে আমাদের &apos;Deen Push Chopper&apos; সেরা
        </div>

        <div className="grid-2" style={{ marginTop: "clamp(20px, 5vw, 40px)" }}>
          <div style={{ order: 0 }}>
            <Image 
              src="/chopper_clean.png" 
              alt="Deen Push Chopper" 
              width={600}
              height={400}
              className="feature-image"
              style={{ width: "100%", height: "auto", borderRadius: "20px", boxShadow: "var(--shadow-lg)" }}
            />
          </div>
          
          <div className="feature-content-box">
            <ul style={{ listStyle: "none" }}>
              {benefits.map((benefit, index) => (
                <li key={index} style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "clamp(10px, 2.5vw, 15px)", 
                  marginBottom: "clamp(12px, 2.5vw, 20px)",
                  fontSize: "var(--fs-base)",
                  fontWeight: "500",
                  color: "#333"
                }}>
                  <div style={{ 
                    minWidth: "28px", 
                    height: "28px", 
                    backgroundColor: "#d12026", 
                    borderRadius: "50%", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    color: "white",
                    fontSize: "0.75rem",
                    flexShrink: 0
                  }}>
                    ✓
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "clamp(30px, 6vw, 50px)" }}>
          <a href="#order" className="btn-primary">
            অর্ডার করতে চাই
          </a>
        </div>
      </div>

      <style jsx>{`
        @media (min-width: 992px) {
          .feature-content-box {
            padding-left: 40px;
          }
        }
      `}</style>
    </section>
  );
};

export default Features;
