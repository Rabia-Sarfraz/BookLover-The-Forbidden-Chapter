function Cart({ cartItems, removeFromCart, setPage, onCheckout }) {
  const total = cartItems.reduce((sum, i) => sum + i.price, 0);

  return (
    <div className="cart-page">
      <style>{`
        .cart-page {
          max-width: 600px;
          margin: 40px auto;
          background: #1c1512;
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 26px 30px;
          border-radius: 18px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
          animation: slideUp 0.4s ease;
          color: #f3ece3;
        }
        .cart-page h1 {
          font-family: "Playfair Display", Georgia, serif;
          margin-top: 10px;
        }
        .btn-back {
          background: transparent;
          color: #cbbdad;
          padding: 4px 0;
          font-weight: 500;
          font-size: 14px;
        }
        .btn-back:hover {
          background: transparent;
          color: #ff8a3d;
          transform: translateX(-3px);
        }
        .empty-text {
          color: #b3a596;
          font-size: 15px;
        }
        .cart-list {
          margin-top: 10px;
        }
        .cart-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          transition: background-color 0.25s ease;
          animation: fadeInUp 0.35s ease both;
        }
        .cart-item:hover {
          background-color: rgba(255, 255, 255, 0.02);
        }
        .cart-item-img {
          width: 48px;
          height: 68px;
          object-fit: cover;
          border-radius: 6px;
        }
        .cart-item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .cart-item-info .item-name {
          font-weight: 600;
          color: #f3ece3;
          font-size: 15px;
        }
        .cart-item-info .item-price {
          color: #d8a24a;
          font-size: 14px;
        }
        .btn-remove {
          background: rgba(255, 63, 63, 0.15);
          color: #ff8a8a;
          border: 1px solid rgba(255, 63, 63, 0.3);
          border-radius: 16px;
          padding: 7px 13px;
          font-size: 13px;
        }
        .btn-remove:hover {
          background: rgba(255, 63, 63, 0.28);
        }
        .cart-summary {
          margin-top: 20px;
          text-align: right;
        }
        .total-price {
          color: #d8a24a;
          margin-bottom: 12px;
        }
        .btn-checkout {
          background: linear-gradient(135deg, #ff8a3d, #ff3f6c);
          color: #14100e;
          font-weight: 600;
          border-radius: 20px;
          padding: 10px 22px;
          font-size: 14px;
        }
        .btn-checkout:hover {
          filter: brightness(1.08);
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <button className="btn-back" onClick={() => setPage("landing")}>
        ← Back to Shop
      </button>
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="empty-text">Your cart is empty. Go add a good book!</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-price">Rs. {item.price}</span>
              </div>
              <button className="btn-remove" onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="cart-summary">
          <h3 className="total-price">Total: Rs. {total}</h3>
          <button className="btn-checkout" onClick={onCheckout}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;