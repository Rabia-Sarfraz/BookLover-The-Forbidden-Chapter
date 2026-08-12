import { useState, useRef } from "react";

function Item({ item, addToCart, index }) {
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  const handleAdd = () => {
    addToCart(item);
    setJustAdded(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div className="item-card" style={{ animationDelay: `${index * 0.08}s` }}>
      <style>{`
        .item-card {
          background: #1c1512;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 18px;
          width: 240px;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          animation: fadeInUp 0.5s ease both;
        }
        .item-card:hover {
          transform: translateY(-8px);
          border-color: rgba(255, 138, 61, 0.4);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 24px rgba(255, 106, 61, 0.12);
        }
        .item-image {
          width: 100%;
          height: 210px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 14px;
          transition: transform 0.35s ease;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
        }
        .item-card:hover .item-image {
          transform: scale(1.03);
        }
        .item-name {
          color: #f3ece3;
          font-family: "Playfair Display", Georgia, serif;
          margin: 4px 0;
          font-size: 18px;
          font-weight: 600;
        }
        .item-desc {
          font-size: 14px;
          color: #b3a596;
          min-height: 48px;
          line-height: 1.55;
        }
        .item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 14px;
        }
        .item-price {
          font-weight: 600;
          color: #d8a24a;
          font-size: 15px;
        }
        .btn-add {
          background: linear-gradient(135deg, #ff8a3d, #ff3f6c);
          color: #14100e;
          font-weight: 600;
          border-radius: 20px;
          padding: 8px 16px;
          font-size: 13px;
          transition: transform 0.2s ease, filter 0.2s ease, background 0.2s ease;
        }
        .btn-add:hover {
          filter: brightness(1.08);
          transform: translateY(-1px);
        }
        .btn-add:active {
          transform: translateY(0) scale(0.96);
        }
        .btn-add.added {
          background: linear-gradient(135deg, #4bcf85, #2e9e63);
          color: #0d1a12;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <img src={item.image} alt={item.name} className="item-image" />
      <h3 className="item-name">{item.name}</h3>
      <p className="item-desc">{item.desc}</p>
      <div className="item-footer">
        <span className="item-price">Rs. {item.price}</span>
        <button className={`btn-add ${justAdded ? "added" : ""}`} onClick={handleAdd}>
          {justAdded ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default Item;