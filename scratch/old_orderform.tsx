'use client';

import React, { useState } from 'react';

const OrderForm = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState('small');
  const [shippingLocation, setShippingLocation] = useState('inside');

  const products = [
    { id: 'small', name: 'Deen Push Chopper Small (700ml)', price: 650, blades: '3 steel blades' },
    { id: 'big', name: 'Deen Push Chopper Big (1100ml)', price: 850, blades: '5 steel blades' }
  ];

  const shippingOptions = [
    { id: 'inside', name: 'Inside Dhaka', charge: 70 },
    { id: 'outside', name: 'Outside Dhaka', charge: 120 }
  ];

  const product = products.find(p => p.id === selectedProduct) || products[0];
  const shipping = shippingOptions.find(s => s.id === shippingLocation) || shippingOptions[0];
  
  const pricePerItem = product.price;
  const deliveryCharge = shipping.charge;
  const total = (pricePerItem * quantity) + deliveryCharge;

  return (
    <section id="order" className="section-padding" style={{ backgroundColor: '#f9fafb' }}>
      <div className="container">
        <div className="section-title-box">
          αªåαª¬αª¿αª╛αª░ αªàαª░αºìαªíαª╛αª░αªƒαª┐ αªòαª¿αª½αª╛αª░αºìαª« αªòαª░αªñαºç αª¿αª┐αªÜαºçαª░ αª½αª░αª«αªƒαª┐ αª¬αºéαª░αªú αªòαª░αºüαª¿
        </div>

        <form style={{ marginTop: '50px' }}>
          <div className="order-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: '1.2fr 0.8fr', 
            gap: '30px' 
          }}>
            {/* Billing Details Container */}
            <div style={{
              backgroundColor: 'white',
              padding: '35px',
              borderRadius: '15px',
              boxShadow: 'var(--shadow)',
              border: '1px solid #efefef'
            }}>
              <h3 style={{ marginBottom: '25px', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>αª¼αª┐αª▓αª┐αªé αªíαª┐αªƒαºçαªçαª▓αª╕</h3>
              
              <div style={{ display: 'grid', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>αªåαª¬αª¿αª╛αª░ αª¿αª╛αª« (αª¿αª╛αª« αª▓αª┐αªûαºüαª¿) *</label>
                  <input type="text" placeholder="αª¬αºüαª░αºï αª¿αª╛αª« αª▓αª┐αªûαºüαª¿" required style={{
                    width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem'
                  }} />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>αªåαª¬αª¿αª╛αª░ αª«αºïαª¼αª╛αªçαª▓ αª¿αª╛αª«αºìαª¼αª╛αª░ *</label>
                  <input type="tel" placeholder="αª╕αªáαª┐αªò αª«αºïαª¼αª╛αªçαª▓ αª¿αª╛αª«αºìαª¼αª╛αª░ αª▓αª┐αªûαºüαª¿" required style={{
                    width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem'
                  }} />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>αªåαª¬αª¿αª╛αª░ αª╕αª«αºìαª¬αºéαª░αºìαªú αªáαª┐αªòαª╛αª¿αª╛ *</label>
                  <textarea placeholder="αª¼αª┐αª╕αºìαªñαª╛αª░αª┐αªñ αªáαª┐αªòαª╛αª¿αª╛ αª▓αª┐αªûαºüαª¿ (αªùαºìαª░αª╛αª«/αª«αª╣αª▓αºìαª▓αª╛, αªÑαª╛αª¿αª╛, αª£αºçαª▓αª╛)" required style={{
                    width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem', minHeight: '100px'
                  }}></textarea>
                </div>

                {/* Product Selection */}
                <div style={{ marginTop: '10px' }}>
                  <label style={{ display: 'block', marginBottom: '15px', fontWeight: '700', fontSize: '1.1rem' }}>αªòαºìαª»αª╛αªƒαª╛αªùαª░αª┐ αª╕αª┐αª▓αºçαªòαºìαªƒ αªòαª░αºüαª¿ *</label>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    {products.map((p) => (
                      <label key={p.id} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px', 
                        padding: '15px', 
                        border: selectedProduct === p.id ? '2px solid var(--primary)' : '1px solid #ddd',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        backgroundColor: selectedProduct === p.id ? '#fff9f9' : 'white',
                        transition: 'all 0.2s'
                      }}>
                        <input 
                          type="radio" 
                          name="product" 
                          checked={selectedProduct === p.id} 
                          onChange={() => setSelectedProduct(p.id)}
                          style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '700', color: '#333' }}>{p.name}</div>
                          <div style={{ fontSize: '0.9rem', color: '#666' }}>{p.blades}</div>
                        </div>
                        <div style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--primary)' }}>αº│ {p.price}</div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Shipping Selection */}
                <div style={{ marginTop: '10px' }}>
                  <label style={{ display: 'block', marginBottom: '15px', fontWeight: '700', fontSize: '1.1rem' }}>αª╢αª┐αª¬αª┐αªé αªÅαª░αª┐αª»αª╝αª╛ αª╕αª┐αª▓αºçαªòαºìαªƒ αªòαª░αºüαª¿ *</label>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    {shippingOptions.map((s) => (
                      <label key={s.id} style={{ 
                        flex: 1,
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '10px', 
                        padding: '15px', 
                        border: shippingLocation === s.id ? '2px solid var(--primary)' : '1px solid #ddd',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        backgroundColor: shippingLocation === s.id ? '#fff9f9' : 'white'
                      }}>
                        <input 
                          type="radio" 
                          name="shipping" 
                          checked={shippingLocation === s.id} 
                          onChange={() => setShippingLocation(s.id)}
                          style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                        />
                        <span style={{ fontWeight: '600' }}>{s.name} (αº│ {s.charge})</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fdf2f2', border: '1px solid #fee2e2', borderRadius: '8px' }}>
                <h4 style={{ marginBottom: '10px', color: '#b91c1c' }}>αª¬αºçαª«αºçαª¿αºìαªƒ αª«αºçαªÑαªí</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input type="radio" checked readOnly style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                  <span style={{ fontWeight: '600' }}>αªòαºìαª»αª╛αª╢ αªàαª¿ αªíαºçαª▓αª┐αª¡αª╛αª░αª┐ (αª¬αªúαºìαª» αª╣αª╛αªñαºç αª¬αºçαª»αª╝αºç αª¬αºçαª«αºçαª¿αºìαªƒ αªòαª░αª¼αºçαª¿)</span>
                </div>
              </div>
            </div>

            {/* Order Summary Container */}
            <div style={{
              backgroundColor: 'white',
              padding: '35px',
              borderRadius: '15px',
              boxShadow: 'var(--shadow)',
              border: '1px solid #efefef',
              height: 'fit-content'
            }}>
              <h3 style={{ marginBottom: '25px', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>αªåαª¬αª¿αª╛αª░ αªàαª░αºìαªíαª╛αª░</h3>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', paddingBottom: '15px', borderBottom: '1px solid #f0f0f0' }}>
                <span>αª¬αºìαª░αºïαªíαª╛αªòαºìαªƒ</span>
                <span>αª╕αª╛αª¼αªƒαºïαªƒαª╛αª▓</span>
              </div>

              <div style={{ display: 'flex', gap: '15px', padding: '20px 0', borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
                <div style={{ width: '60px', height: '60px', overflow: 'hidden', borderRadius: '5px' }}>
                  <img src="/hero.jpg" alt="Choppe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600', lineHeight: '1.2' }}>{product.name} ├ù {quantity}</div>
                </div>
                <div style={{ fontWeight: '700', minWidth: '80px', textAlign: 'right' }}>
                  αº│ {pricePerItem * quantity}
                </div>
              </div>

              {/* Quantity Selector */}
              <div style={{ padding: '20px 0', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600' }}>αª¬αª░αª┐αª«αª╛αª¿</span>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '5px' }}>
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: '5px 15px', background: '#f9f9f9', borderRight: '1px solid #ddd' }}>-</button>
                  <span style={{ padding: '5px 15px', minWidth: '40px', textAlign: 'center' }}>{quantity}</span>
                  <button type="button" onClick={() => setQuantity(quantity + 1)} style={{ padding: '5px 15px', background: '#f9f9f9', borderLeft: '1px solid #ddd' }}>+</button>
                </div>
              </div>

              <div style={{ padding: '15px 0', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between' }}>
                <span>αª╢αª┐αª¬αª┐αªé αªÜαª╛αª░αºìαª£</span>
                <span style={{ fontWeight: '600' }}>αº│ {deliveryCharge}</span>
              </div>

              <div style={{ padding: '20px 0', display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: '800', color: 'var(--primary)' }}>
                <span>αª╕αª░αºìαª¼αª«αºïαªƒ</span>
                <span>αº│ {total}</span>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '18px', fontSize: '1.4rem', borderRadius: '10px', marginTop: '10px' }}>
                αªàαª░αºìαªíαª╛αª░ αªòαª¿αª½αª╛αª░αºìαª« αªòαª░αºüαª¿
              </button>
            </div>
          </div>
        </form>
      </div>

      <style jsx>{`
        @media (max-width: 991px) {
          .order-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default OrderForm;
