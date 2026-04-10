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
          fontSize: '2.5rem',
          fontWeight: '900',
          color: 'var(--primary)',
          fontStyle: 'italic',
          letterSpacing: '2px'
        }}>
          GenZ BD Shop
        </div>
      </div>
    </header>
  );
};

export default Header;
