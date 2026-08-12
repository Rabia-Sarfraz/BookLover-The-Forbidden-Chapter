function Navbar({ page, setPage, cartCount }) {
  return (
    <header className="navbar">
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 20;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 34px;
          background: rgba(18, 13, 11, 0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .nav-brand {
          color: #f3ece3;
          font-family: "Playfair Display", Georgia, serif;
          font-weight: 600;
          font-size: 21px;
          letter-spacing: 0.4px;
          cursor: pointer;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .nav-link {
          background: transparent;
          color: #cbbdad;
          padding: 4px 2px;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.3px;
        }
        .nav-link:hover {
          background: transparent;
          color: #f3ece3;
          transform: none;
        }
        .nav-link.active {
          color: #f3ece3;
          border-bottom: 1px solid #ff8a3d;
        }
        .nav-cart {
          position: relative;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff8a3d, #ff3f6c);
          font-size: 14px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nav-cart:hover {
          filter: brightness(1.1);
        }
        .cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #14100e;
          color: #f3ece3;
          font-size: 10px;
          font-weight: bold;
          border-radius: 50%;
          width: 17px;
          height: 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.2);
          animation: pulseBadge 0.4s ease;
        }
        @keyframes pulseBadge {
          0% { transform: scale(0.6); }
          60% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        @media (max-width: 480px) {
          .navbar { padding: 14px 18px; }
          .nav-links { gap: 14px; }
          .nav-brand { font-size: 16px; }
        }
      `}</style>
      <div className="nav-brand" onClick={() => setPage("landing")}>
        The Forbidden Chapter
      </div>
      <nav className="nav-links">
        <button
          className={`nav-link ${page === "landing" ? "active" : ""}`}
          onClick={() => setPage("landing")}
        >
          Home
        </button>
        <button className="nav-link" onClick={() => setPage("landing")}>
          Gallery
        </button>
        <button className="nav-cart" onClick={() => setPage("cart")}>
          🛒
          <span key={cartCount} className="cart-badge">
            {cartCount}
          </span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;