import { useState } from "react";

function Newsletter({ heroImage }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <section
      className="newsletter"
      style={
        heroImage
          ? {
              backgroundImage: `linear-gradient(180deg, rgba(20,16,14,0.75), rgba(20,16,14,0.9)), url(${heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <style>{`
        .newsletter {
          max-width: 460px;
          margin: 20px auto 10px;
          text-align: center;
          color: #f3ece3;
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 32px 26px;
          border-radius: 16px;
        }
        .newsletter h2 {
          font-family: "Playfair Display", Georgia, serif;
          margin-bottom: 6px;
          font-size: 24px;
        }
        .newsletter p {
          font-size: 14.5px;
          color: #b3a596;
          margin-bottom: 18px;
        }
        .newsletter-form {
          display: flex;
          gap: 8px;
        }
        .newsletter-form input {
          flex: 1;
          padding: 11px 15px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: #14100e;
          color: #f3ece3;
          font-size: 14px;
        }
        .newsletter-form button {
          background: linear-gradient(135deg, #ff8a3d, #ff3f6c);
          color: #14100e;
          font-weight: 600;
          border-radius: 20px;
          padding: 11px 20px;
          font-size: 14px;
        }
        .newsletter-form button:hover {
          filter: brightness(1.08);
        }
        .success-box {
          margin-top: 14px;
          background: rgba(60, 180, 110, 0.15);
          border: 1px solid rgba(60, 180, 110, 0.4);
          color: #7be2a8;
          padding: 11px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 15px;
          animation: slideUp 0.4s ease;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 480px) {
          .newsletter-form { flex-direction: column; }
        }
      `}</style>
      <h2>Stay in the Story</h2>
      <p>Subscribe for new releases, cover reveals, and reader-only discounts.</p>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Subscribe</button>
      </form>
      {subscribed && <div className="success-box">✅ Successfully Subscribed!</div>}
    </section>
  );
}

export default Newsletter;