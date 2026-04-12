import React from 'react';

const Trust = () => {
  const points = [
    { label: 'দ্রুত এবং কার্যকরী কাটিং', iconText: '⚡' },
    { label: 'সহজ ও নিরাপদ ব্যবহার', iconText: '🛡️' },
    { label: 'ক্যাশ অন ডেলিভারি সুবিধা', iconText: '📦' },
    { label: 'প্রিমিয়াম স্টেইনলেস স্টিল', iconText: '⚙️' },
    { label: 'সেরা দামের নিশ্চয়তা', iconText: '🏷️' },
    { label: '১০০% অরিজিনাল পণ্য', iconText: '✅' }
  ];

  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-title-box">
          আমাদের উপর কেন আস্থা রাখবেন
        </div>

        <div className="grid-3" style={{ marginTop: "clamp(30px, 6vw, 50px)" }}>
          {points.map((point, index) => (
            <div key={index} className="trust-card" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div className="trust-icon-container" style={{ 
                backgroundColor: "var(--secondary)", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                fontSize: "clamp(2rem, 5vw, 3rem)"
              }}>
                {point.iconText}
              </div>
              <div className="trust-label" style={{ width: "100%", textAlign: "center" }}>
                {point.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "clamp(40px, 8vw, 60px)" }}>
          <a href="#order" className="btn-primary">
            অর্ডার করতে চাই
          </a>
        </div>
      </div>
    </section>
  );
};

export default Trust;
