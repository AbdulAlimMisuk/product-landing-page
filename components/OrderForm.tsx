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
          আপনার অর্ডারটি কনফার্ম করতে নিচের ফরমটি পূরণ করুন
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
              <h3 style={{ marginBottom: '25px', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>বিলিং ডিটেইলস</h3>
              
              <div style={{ display: 'grid', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>আপনার নাম (নাম লিখুন) *</label>
                  <input type="text" placeholder="পুরো নাম লিখুন" required style={{
                    width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem'
                  }} />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>আপনার মোবাইল নাম্বার *</label>
                  <input type="tel" placeholder="সঠিক মোবাইল নাম্বার লিখুন" required style={{
                    width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem'
                  }} />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>আপনার সম্পূর্ণ ঠিকানা *</label>
                  <textarea placeholder="বিস্তারিত ঠিকানা লিখুন (গ্রাম/মহল্লা, থানা, জেলা)" required style={{
                    width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '1rem', minHeight: '100px'
                  }}></textarea>
                </div>

                {/* Product Selection */}
                <div style={{ marginTop: '10px' }}>
                  <label style={{ display: 'block', marginBottom: '15px', fontWeight: '700', fontSize: '1.1rem' }}>ক্যাটাগরি সিলেক্ট করুন *</label>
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
                        <div style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--primary)' }}>৳ {p.price}</div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Shipping Selection */}
                <div style={{ marginTop: '10px' }}>
                  <label style={{ display: 'block', marginBottom: '15px', fontWeight: '700', fontSize: '1.1rem' }}>শিপিং এরিয়া সিলেক্ট করুন *</label>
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
                        <span style={{ fontWeight: '600' }}>{s.name} (৳ {s.charge})</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fdf2f2', border: '1px solid #fee2e2', borderRadius: '8px' }}>
                <h4 style={{ marginBottom: '10px', color: '#b91c1c' }}>পেমেন্ট মেথড</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input type="radio" checked readOnly style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                  <span style={{ fontWeight: '600' }}>ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে পেমেন্ট করবেন)</span>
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
              <h3 style={{ marginBottom: '25px', borderBottom: '2px solid #f0f0f0', paddingBottom: '10px' }}>আপনার অর্ডার</h3>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', paddingBottom: '15px', borderBottom: '1px solid #f0f0f0' }}>
                <span>প্রোডাক্ট</span>
                <span>সাবটোটাল</span>
              </div>

              <div style={{ display: 'flex', gap: '15px', padding: '20px 0', borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
                <div style={{ width: '60px', height: '60px', overflow: 'hidden', borderRadius: '5px' }}>
                  <img src="/hero.jpg" alt="Choppe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600', lineHeight: '1.2' }}>{product.name} × {quantity}</div>
                </div>
                <div style={{ fontWeight: '700', minWidth: '80px', textAlign: 'right' }}>
                  ৳ {pricePerItem * quantity}
                </div>
              </div>

              {/* Quantity Selector */}
              <div style={{ padding: '20px 0', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600' }}>পরিমান</span>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '5px' }}>
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: '5px 15px', background: '#f9f9f9', borderRight: '1px solid #ddd' }}>-</button>
                  <span style={{ padding: '5px 15px', minWidth: '40px', textAlign: 'center' }}>{quantity}</span>
                  <button type="button" onClick={() => setQuantity(quantity + 1)} style={{ padding: '5px 15px', background: '#f9f9f9', borderLeft: '1px solid #ddd' }}>+</button>
                </div>
              </div>

              <div style={{ padding: '15px 0', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between' }}>
                <span>শিপিং চার্জ</span>
                <span style={{ fontWeight: '600' }}>৳ {deliveryCharge}</span>
              </div>

              <div style={{ padding: '20px 0', display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: '800', color: 'var(--primary)' }}>
                <span>সর্বমোট</span>
                <span>৳ {total}</span>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '18px', fontSize: '1.4rem', borderRadius: '10px', marginTop: '10px' }}>
                অর্ডার কনফার্ম করুন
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
