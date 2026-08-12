import { useState } from "react";

function AgeGate({ onVerify, onClose }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const age = parseInt(value, 10);
    if (isNaN(age)) {
      setError("Please enter a valid age.");
      return;
    }
    if (age < 18) {
      setError("You must be 18 or older to view this section.");
      return;
    }
    onVerify();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          animation: fadeIn 0.25s ease;
        }
        .modal-box {
          background: #1c1512;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 28px;
          border-radius: 16px;
          width: 300px;
          text-align: center;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6);
          animation: popIn 0.3s ease;
        }
        .modal-box h3 {
          font-family: "Playfair Display", Georgia, serif;
          color: #f3ece3;
          margin-top: 0;
        }
        .modal-box p {
          color: #b3a596;
          font-size: 14.5px;
        }
        .modal-box input {
          width: 100%;
          padding: 10px 12px;
          margin: 12px 0 6px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: #14100e;
          color: #f3ece3;
          font-size: 14px;
        }
        .error-text {
          color: #ff6b6b;
          font-size: 13.5px;
          margin: 4px 0 8px;
        }
        .modal-actions {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 10px;
        }
        .btn-cancel {
          background: rgba(255, 255, 255, 0.08);
          color: #f3ece3;
          border-radius: 20px;
          padding: 9px 17px;
          font-size: 14px;
        }
        .btn-cancel:hover {
          background: rgba(255, 255, 255, 0.15);
        }
        .btn-verify {
          background: linear-gradient(135deg, #ff8a3d, #ff3f6c);
          color: #14100e;
          font-weight: 600;
          border-radius: 20px;
          padding: 9px 17px;
          font-size: 14px;
        }
        .btn-verify:hover {
          filter: brightness(1.08);
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <form className="modal-box" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h3>Age Verification</h3>
        <p>Please confirm your age to continue to Murder Mystery.</p>
        <input
          type="number"
          placeholder="Enter your age"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
          autoFocus
        />
        {error && <p className="error-text">{error}</p>}
        <div className="modal-actions">
          <button type="button" className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-verify">
            Confirm
          </button>
        </div>
      </form>
    </div>
  );
}

export default AgeGate;