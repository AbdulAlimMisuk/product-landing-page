import React from 'react';

const Trust = () => {
  const points = [
    { label: 'দ্রুত এবং কার্যকরী কাটিং', iconText: '⚡' },
    { label: 'সহজ ও নিরাপদ ব্যবহার', iconText: '🛡️' },
    { label: 'হাজারো সন্তুষ্ট গ্রাহক', iconText: '👨‍🍳' },
    { label: 'প্রিমিয়াম স্টেইনলেস স্টিল', iconText: '⚙️' },
    { label: 'সেরা দামের নিশ্চয়তা', iconText: '🏷️' },
    { label: '৭ দিনের রিপ্লেসমেন্ট গ্যারান্টি', iconText: '🔄' }
  ];

  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-title-box">
          আমাদের উপর কেন আস্থা রাখবেন
        </div>

        <div className="grid-3" style={{ marginTop: '50px' }}>
          {points.map((point, index) => (
            <div key={index} className="trust-card">
              <div className="trust-icon-container" style={{ 
                backgroundColor: 'var(--secondary)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                fontSize: '3rem'
              }}>
                {point.iconText}
              </div>
              <div className="trust-label">
                {point.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <a href="#order" className="btn-primary">
            অর্ডার করতে চাই
          </a>
        </div>
      </div>
    </section>
  );
};

export default Trust;
