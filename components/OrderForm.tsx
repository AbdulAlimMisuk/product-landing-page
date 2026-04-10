'use client';

import React, { useState } from 'react';

const OrderForm = () => {
  const [quantity, setQuantity] = useState(1);
  const pricePerItem = 1090;
  const deliveryCharge = 60;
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
                  <div style={{ fontSize: '0.95rem', fontWeight: '600' }}>Deen Push Choppe × {quantity}</div>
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
