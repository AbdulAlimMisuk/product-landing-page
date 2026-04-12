import React from 'react';

const reviewsData = [
  { name: 'Nazrul Islam', text: 'দারুণ চপার! আদা রসুন পেস্ট করা অনেক সহজ হয়ে গেছে। ধন্যবাদ GenZ BD Shop।', stars: 5 },
  { name: 'Nasreen Ridy', text: '২০/০৫/২৪ তারিখে অর্ডার করেছিলাম। ডিজাইন টা অনেক সুন্দর এবং কাটাকুটি অনেক ফাস্ট হয়।', stars: 5 },
  { name: 'Ferthouse Onu', text: 'অল্প সময়ে অনেক কাজ করা যায়। এটি সত্যিই আমার প্রত্যাশার চেয়েও ভালো। অসাধারণ সার্ভিস।', stars: 5 },
  { name: 'Nipa Nargis', text: 'কোয়ালিটি অনেক ভালো, একদম মজবুত। যারা ভালো মানের চপার খুঁজছেন তারা নিতে পারেন।', stars: 5 },
  { name: 'Mahir Midlaz', text: 'আগের চেয়ে অনেক দ্রুত রান্না শেষ হয়। ব্লেড গুলো অনেক ধারালো। ডেলিভারি ও ছিল অনেক ফাস্ট।', stars: 5 },
  { name: 'Kaniz Fatema', text: 'অপ্রত্যাশিত সার্ভিস এবং চপারের কোয়ালিটি নিয়ে কোনো প্রশ্নই ওঠে না। অনেক খুশি।', stars: 5 }
];

const Reviews = () => {
  return (
    <section className="section-padding" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="section-title-box">
          অসংখ্য কাস্টমারের রিভিউ সমূহ
        </div>
        
        <div className="grid-3" style={{ marginTop: "clamp(30px, 6vw, 50px)" }}>
          {reviewsData.map((review, index) => (
            <div key={index} className="review-card">
              <div className="review-header">
                <div className="review-avatar">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: "var(--fs-base)" }}>{review.name}</h4>
                  <div className="review-stars">
                    {Array(review.stars).fill(0).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>
              </div>
              <p style={{ color: "#555", fontSize: "var(--fs-sm)", lineHeight: "1.5" }}>
                {review.text}
              </p>
              <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "#888" }}>
                <span>Verified Purchase</span>
                <span style={{ color: "#4caf50" }}>●</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "clamp(40px, 8vw, 60px)" }}>
          <a href="#order" className="btn-primary">
            অর্ডার করতে চাই
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
