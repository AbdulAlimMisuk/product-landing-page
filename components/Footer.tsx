import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#f1f5f9',
      color: '#666',
      padding: '50px 0',
      textAlign: 'center',
      borderTop: '1px solid #e2e8f0'
    }}>
      <div className="container">
        <div style={{
          fontSize: '1.8rem',
          fontWeight: '900',
          color: 'var(--primary)',
          fontStyle: 'italic',
          marginBottom: '20px'
        }}>
          GenZ BD Shop
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '25px', fontWeight: '500' }}>
          <a href="#" style={{ color: '#444' }}>রিফান্ড পলিসি</a>
          <a href="#" style={{ color: '#444' }}>প্রাইভেসি পলিসি</a>
          <a href="#" style={{ color: '#444' }}>শর্তাবলী</a>
        </div>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          © ২০২৫ GenZ BD Shop. সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
};

export default Footer;
