import React from 'react';

const Hero = () => {
  return (
    <section>
      <div className="container" style={{ paddingBottom: '40px', paddingTop: '20px' }}>
        {/* Red Headline Box */}
        <div className="section-title-box">
          আপনার রান্নাঘরের কাজকে সহজ ও দ্রুত করুন প্রিমিয়াম 'Deen Push Chopper' দিয়ে
        </div>
        
        <p style={{ 
          textAlign: 'center', 
          fontSize: '1.4rem', 
          fontWeight: '600', 
          marginBottom: '30px',
          color: '#444'
        }}>
          মাছ, মাংস, সবজি সব কিছু চপ করা হবে এখন নিমিষেই। সময় বাঁচান, রান্নাকে করুন আনন্দময়।
        </p>

        {/* Hero Image Container */}
        <div style={{ 
          position: 'relative', 
          maxWidth: '900px', 
          margin: '0 auto',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/hero.jpg" 
            alt="Deen Push Chopper"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
          
          {/* Best Quality Badge */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            background: 'var(--primary)',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '1.2rem',
            transform: 'rotate(-5deg)',
            boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
            border: '2px dashed white'
          }}>
            BEST QUALITY
          </div>
        </div>

        {/* Order Button */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href="#order" className="btn-primary" style={{ textDecoration: 'none' }}>
            অর্ডার করতে চাই
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
