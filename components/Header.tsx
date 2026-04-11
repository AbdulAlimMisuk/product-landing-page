import React from 'react';

const Header = () => {
  return (
    <header style={{
      backgroundColor: 'white',
      padding: '20px 0',
      borderBottom: '1px solid #eee'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          height: '60px',
          display: 'flex',
          alignItems: 'center'
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/logo.png" 
            alt="GenZ BD Shop" 
            style={{ height: '100%', width: 'auto' }} 
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
