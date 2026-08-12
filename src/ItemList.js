import Item from "./Item";

function ItemList({ title, subtitle, items, addToCart, locked, onRequestUnlock }) {
  return (
    <section className="genre-section">
      <style>{`
        .genre-section {
          max-width: 1000px;
          margin: 0 auto 46px;
          padding: 0 24px;
        }
        .genre-header {
          text-align: center;
          margin-bottom: 26px;
        }
        .genre-header h2 {
          font-family: "Playfair Display", Georgia, serif;
          color: #f3ece3;
          font-size: 30px;
          font-weight: 600;
          margin-bottom: 6px;
        }
        .genre-subtitle {
          color: #b3a596;
          font-size: 15px;
          font-style: italic;
        }
        .item-list {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
        }
        .locked-panel {
          background: rgba(255, 255, 255, 0.02);
          border: 1px dashed rgba(255, 138, 61, 0.35);
          border-radius: 16px;
          padding: 44px 20px;
          text-align: center;
          color: #f3ece3;
          max-width: 440px;
          margin: 0 auto;
        }
        .locked-icon {
          font-size: 34px;
          animation: pulseLock 1.8s ease-in-out infinite;
        }
        .locked-panel h3 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 19px;
          margin: 10px 0 6px;
        }
        .locked-panel p {
          font-size: 15px;
          color: #b3a596;
          margin-bottom: 18px;
        }
        .btn-verify {
          background: linear-gradient(135deg, #ff8a3d, #ff3f6c);
          color: #14100e;
          font-weight: 600;
          border-radius: 20px;
          padding: 9px 20px;
          font-size: 14px;
        }
        .btn-verify:hover {
          filter: brightness(1.08);
        }
        @keyframes pulseLock {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.65; }
        }
      `}</style>
      <div className="genre-header">
        <h2>{title}</h2>
        <p className="genre-subtitle">{subtitle}</p>
      </div>

      {locked ? (
        <div className="locked-panel">
          <div className="locked-icon">🔒</div>
          <h3>18+ Restricted Section</h3>
          <p>This genre contains mature themes. Verify your age to browse Murder Mystery titles.</p>
          <button className="btn-verify" onClick={onRequestUnlock}>
            Verify Age
          </button>
        </div>
      ) : (
        <div className="item-list">
          {items.map((item, i) => (
            <Item key={item.name} item={item} addToCart={addToCart} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ItemList;