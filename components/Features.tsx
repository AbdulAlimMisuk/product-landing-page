import React from 'react';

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
    <section className="section-padding" style={{ backgroundColor: 'var(--secondary)' }}>
      <div className="container">
        <div className="section-title-box">
          যে কারণে আমাদের 'Deen Push Chopper' সেরা
        </div>

        <div className="grid-2" style={{ marginTop: '40px' }}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/chopper_clean.png" 
              alt="Deen Push Chopper" 
              style={{ width: '100%', borderRadius: '20px', boxShadow: 'var(--shadow-lg)' }}
            />
          </div>
          
          <div style={{ paddingLeft: '20px' }}>
            <ul style={{ listStyle: 'none' }}>
              {benefits.map((benefit, index) => (
                <li key={index} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '15px', 
                  marginBottom: '20px',
                  fontSize: '1.2rem',
                  fontWeight: '500',
                  color: '#333'
                }}>
                  <div style={{ 
                    minWidth: '30px', 
                    height: '30px', 
                    backgroundColor: '#d12026', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '0.8rem'
                  }}>
                    ✓
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href="#order" className="btn-primary">
            অর্ডার করতে চাই
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
