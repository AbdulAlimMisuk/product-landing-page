"use client";

import React, { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { useApi } from "@/provider/ApiContext";

interface Product {
  id: number | string;
  name: string;
  slug: string;
  new_price: number;
  image: string;
  blades?: string; // Preserve user's old props if needed for labels
}

interface ShippingOption {
  id: number | string;
  name: string;
  amount: number;
}

const OrderForm = () => {
  const { getProductBySlug, getShippingCharges, createOrder } = useApi();

  // 🔹 ENV SLUGS
  const slugs = useMemo(
    () =>
      process.env.NEXT_PUBLIC_PRODUCT_SLUGS
        ? process.env.NEXT_PUBLIC_PRODUCT_SLUGS.split(",")
        : [],
    [],
  );

  // 🔹 STATES
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [shippingLocation, setShippingLocation] = useState<string | number>("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  // 🔥 LOAD PRODUCTS
 useEffect(() => {
  const loadProducts = async () => {
    try {
      const results = await Promise.all(
        slugs.map(async (slug) => {
          const res = await getProductBySlug(slug);
          console.log("PRODUCT RES:", res);

          const p = res?.data?.product || res?.product || res?.data;

          if (p) return p;
          return null;
        })
      );

      const filtered = results.filter(Boolean);
      setProducts(filtered);

      if (filtered.length > 0) {
        setSelectedProduct(filtered[0].slug);
      }
    } catch (err) {
      console.log("PRODUCT ERROR:", err);
    }
  };

  if (slugs.length > 0) loadProducts();
}, [slugs, getProductBySlug]);

  // 🔥 LOAD SHIPPING
 useEffect(() => {
  const loadShipping = async () => {
    try {
      const res = await getShippingCharges();
      console.log("SHIPPING RES:", res);

      const data = res?.data || res || [];
      setShippingOptions(data);

      if (data.length > 0) {
        setShippingLocation(data[0].id);
      }
    } catch (err) {
      console.log("SHIPPING ERROR:", err);
    }
  };

  loadShipping();
}, [getShippingCharges]);

  // 🔹 SELECTED DATA
  const product = products.find((p) => p.slug === selectedProduct);
  const shipping = shippingOptions.find((s) => s.id === shippingLocation);

  const pricePerItem = Number(product?.new_price) || 0;
  const deliveryCharge = Number(shipping?.amount) || 0;
  const total = pricePerItem * quantity + deliveryCharge;

  // 🔹 HANDLERS
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!product) return alert("Product not loaded");

    const payload = {
      name: form.name,
      phone: form.phone,
      address: form.address,
      area: Number(shippingLocation),
      payment_method: "cod",
      items: [
        {
          product_id: Number(product.id),
          qty: quantity,
        },
      ],
      total: total,
    };

    try {
      setLoading(true);
      await createOrder(payload);
      alert("অর্ডার সফল হয়েছে ✅");
      setForm({ name: "", phone: "", address: "" });
      setQuantity(1);
    } catch (err: any) {
      console.error("ORDER ERROR:", err);
      // Show the actual backend message if available
      const msg = err.message || "অর্ডার ব্যর্থ হয়েছে ❌";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="order" className="section-padding" style={{ backgroundColor: "#f9fafb" }}>
      <div className="container">
        <div className="section-title-box">
          আপনার অর্ডারটি কনফার্ম করতে নিচের ফরমটি পূরণ করুন
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: "clamp(20px, 5vw, 50px)" }}>
          <div className="order-grid">
            {/* BILLING SECTION */}
            <div style={{
              backgroundColor: "white",
              padding: "clamp(20px, 5vw, 35px)",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              border: "1px solid #efefef"
            }}>
              <h3 style={{ marginBottom: "20px", borderBottom: "2px solid #f0f0f0", paddingBottom: "10px", fontSize: "var(--fs-xl)" }}>বিলিং ডিটেইলস</h3>
              
              <div style={{ display: "grid", gap: "15px" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: "600", fontSize: "var(--fs-sm)" }}>আপনার নাম *</label>
                  <input 
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="পুরো নাম লিখুন" 
                    required 
                    style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "var(--fs-base)" }} 
                  />
                </div>
                
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: "600", fontSize: "var(--fs-sm)" }}>আপনার মোবাইল নাম্বার *</label>
                  <input 
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="সঠিক মোবাইল নাম্বার" 
                    required 
                    style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "var(--fs-base)" }} 
                  />
                </div>
                
                <div>
                  <label style={{ display: "block", marginBottom: "6px", fontWeight: "600", fontSize: "var(--fs-sm)" }}>আপনার সম্পূর্ণ ঠিকানা *</label>
                  <textarea 
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="বিস্তারিত ঠিকানা" 
                    required 
                    style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", minHeight: "80px", fontSize: "var(--fs-base)" }}
                  />
                </div>

                {/* PRODUCT SELECTION */}
                <div style={{ marginTop: "10px" }}>
                  <label style={{ display: "block", marginBottom: "12px", fontWeight: "700", fontSize: "var(--fs-base)" }}>পণ্য নির্বাচন করুন *</label>
                  <div style={{ display: "grid", gap: "10px" }}>
                    {products.map((p) => (
                      <label key={p.id} style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "10px", 
                        padding: "12px", 
                        border: selectedProduct === p.slug ? "2px solid var(--primary)" : "1.5px solid #ddd",
                        borderRadius: "10px",
                        cursor: "pointer",
                        backgroundColor: selectedProduct === p.slug ? "#fff9f9" : "white",
                        transition: "all 0.2s"
                      }}>
                        <input 
                          type="radio" 
                          checked={selectedProduct === p.slug}
                          onChange={() => setSelectedProduct(p.slug)}
                          style={{ width: "18px", height: "18px", accentColor: "var(--primary)" }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: "700", color: "#333", fontSize: "var(--fs-base)" }}>{p.name}</div>
                          <div style={{ fontSize: "var(--fs-xs)", color: "#666" }}>{p.blades}</div>
                        </div>
                        <div style={{ fontWeight: "800", fontSize: "var(--fs-base)", color: "var(--primary)" }}>৳ {p.new_price}</div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* SHIPPING SELECTION */}
                <div style={{ marginTop: "10px" }}>
                  <label style={{ display: "block", marginBottom: "12px", fontWeight: "700", fontSize: "var(--fs-base)" }}>শিপিং এরিয়া *</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    {shippingOptions.map((s) => (
                      <label key={s.id} style={{ 
                        flex: "1 1 calc(50% - 10px)",
                        minWidth: "120px",
                        display: "flex", 
                        alignItems: "center", 
                        gap: "8px", 
                        padding: "10px", 
                        border: shippingLocation === s.id ? "2px solid var(--primary)" : "1.5px solid #ddd",
                        borderRadius: "10px",
                        cursor: "pointer",
                        backgroundColor: shippingLocation === s.id ? "#fff9f9" : "white"
                      }}>
                        <input 
                          type="radio" 
                          checked={shippingLocation === s.id} 
                          onChange={() => setShippingLocation(s.id)}
                          style={{ width: "16px", height: "16px", accentColor: "var(--primary)" }}
                        />
                        <span style={{ fontWeight: "600", fontSize: "var(--fs-sm)" }}>{s.name} (৳ {s.amount})</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#fdf2f2", border: "1px solid #fee2e2", borderRadius: "10px" }}>
                <h4 style={{ marginBottom: "8px", color: "#b91c1c", fontSize: "var(--fs-base)" }}>পেমেন্ট মেথড</h4>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <input type="radio" checked readOnly style={{ width: "16px", height: "16px", accentColor: "var(--primary)" }} />
                  <span style={{ fontWeight: "600", fontSize: "var(--fs-sm)" }}>ক্যাশ অন ডেলিভারি</span>
                </div>
              </div>
            </div>

            {/* SUMMARY SECTION */}
            <div className="order-summary-box" style={{
              backgroundColor: "white",
              padding: "clamp(20px, 5vw, 35px)",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              border: "1px solid #efefef",
              height: "fit-content"
            }}>
              <h3 style={{ marginBottom: "20px", borderBottom: "2px solid #f0f0f0", paddingBottom: "10px", fontSize: "var(--fs-xl)" }}>আপনার অর্ডার</h3>
              
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700", paddingBottom: "10px", borderBottom: "1px solid #f0f0f0", fontSize: "var(--fs-base)" }}>
                <span>প্রোডাক্ট</span>
                <span>সাবটোটাল</span>
              </div>

              {product && (
                <div style={{ display: "flex", gap: "12px", padding: "15px 0", borderBottom: "1px solid #f0f0f0", alignItems: "center" }}>
                  <div style={{ width: "50px", height: "50px", flexShrink: 0, overflow: "hidden", borderRadius: "5px", border: "1px solid #eee" }}>
                    <Image src={product.image || "/hero.jpg"} alt={product.name} width={50} height={50} style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "var(--fs-sm)", fontWeight: "600", lineHeight: "1.2" }}>{product.name} × {quantity}</div>
                  </div>
                  <div style={{ fontWeight: "700", minWidth: "60px", textAlign: "right", fontSize: "var(--fs-base)" }}>
                    ৳ {pricePerItem * quantity}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div style={{ padding: "15px 0", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: "600", fontSize: "var(--fs-base)" }}>পরিমান</span>
                <div style={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: "5px" }}>
                  <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: "5px 12px", background: "#f9f9f9", borderRight: "1px solid #ddd", fontWeight: "bold" }}>-</button>
                  <span style={{ padding: "5px 12px", minWidth: "35px", textAlign: "center" }}>{quantity}</span>
                  <button type="button" onClick={() => setQuantity(quantity + 1)} style={{ padding: "5px 12px", background: "#f9f9f9", borderLeft: "1px solid #ddd", fontWeight: "bold" }}>+</button>
                </div>
              </div>

              <div style={{ padding: "10px 0", borderBottom: "1px solid #f0f0f0", display: "flex", justifyContent: "space-between", fontSize: "var(--fs-base)" }}>
                <span>শিপিং চার্জ</span>
                <span style={{ fontWeight: "600" }}>৳ {deliveryCharge}</span>
              </div>

              <div style={{ padding: "15px 0", display: "flex", justifyContent: "space-between", fontSize: "var(--fs-xl)", fontWeight: "800", color: "var(--primary)" }}>
                <span>সর্বমোট</span>
                <span>৳ {total}</span>
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                disabled={loading}
                style={{ width: "100%", padding: "16px", borderRadius: "10px", marginTop: "10px", border: "none", cursor: "pointer", display: "flex", justifyContent: "center" }}
              >
                {loading ? "প্রসেসিং হচ্ছে..." : "অর্ডার কনফার্ম করুন"}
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
          .container {
            padding: 0 15px;
          }
        }
      `}</style>
    </section>
  );
};

export default OrderForm;
