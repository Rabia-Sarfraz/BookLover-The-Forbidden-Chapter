import { useState, useRef, useEffect } from "react";
import Navbar from "./Navbar";
import ItemList from "./ItemList";
import Cart from "./Cart";
import AgeGate from "./AgeGate";
import Newsletter from "./Newsletter";

// Moody hero photo (books + fairy lights). Swap this for your own hosted
// image URL any time — just replace the whole string, data URI or not.
const HERO_IMAGE = "https://i.pinimg.com/1200x/da/20/8f/da208f95abb0de5633650378b750842f.jpg"

// Backdrop image shown behind the main card. Swap this URL any time.
const CARD_BACKDROP_IMAGE = "https://i.pinimg.com/736x/64/24/6f/64246f333d7f14f7badb3bde50bb6162.jpg";

// Fades a section in as it scrolls into view.
function Reveal({ children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? "reveal-visible" : ""}`}>
      {children}
    </div>
  );
}

const ph = (bg, fg, text) =>
  `https://placehold.co/300x420/${bg}/${fg}?text=${encodeURIComponent(text)}`;

const fantasyBooks = [
  {
    name: "The Cruel Prince",
    price: 1450,
    desc: "A mortal girl claws her way up the treacherous court of Faerie, where every smile hides a blade.",
    image: "https://i.pinimg.com/736x/c0/dc/5d/c0dc5d14f3db978ed0591c0c7f9b45bd.jpg",
  },
  {
    name: "The Wicked King",
    price: 1500,
    desc: "Crowned but not safe — she must hold a throne of liars long enough to survive her own plan.",
    image: "https://i.pinimg.com/1200x/b6/86/4c/b6864c607bc741979055466ea4cbf968.jpg",
  },
  {
    name: "The Queen of Nothing",
    price: 1550,
    desc: "Exiled and out of options, she returns to Faerie to fight for a crown that was never meant to be hers.",
    image: "https://i.pinimg.com/1200x/81/c2/af/81c2aff1218a97e82a822b942bc1ca1d.jpg",
  },
];

const romanceBooks = [
  {
    name: "Amarbail",
    price: 950,
    desc: "A tale of faith, love, and the winding path back to what truly matters.",
    image: "https://i.pinimg.com/736x/a7/c3/6c/a7c36c45d8b2c39f881e4285795341f2.jpg",
  },
  {
    name: "Twisted Hate",
    price: 1050,
    desc: "Rivalry turns to something far more dangerous when two enemies are forced together.",
    image: "https://i.pinimg.com/736x/36/be/58/36be58122ea13ebb4f45231d247b53ff.jpg",
  },
  {
    name: "Pir e Kamil",
    price: 1100,
    desc: "Two souls, broken in different ways, find redemption on the same road to truth.",
    image: "https://i.pinimg.com/736x/4e/15/d4/4e15d4313789b67bf287afc8de2ac4c6.jpg",
  },
];

const mysteryBooks = [
  {
    name: "A Good Girl's Guide to Murder",
    price: 1350,
    desc: "A school project reopens a five-year-old murder case — and the killer is still out there.",
    image: "https://i.pinimg.com/736x/24/ed/dc/24eddcefaa1b938d2341a4db56ef87d5.jpg",
  },
  {
    name: "As Good as Dead",
    price: 1400,
    desc: "One last case threatens to unravel everything she fought to put right.",
    image: "https://i.pinimg.com/736x/79/c1/ba/79c1ba35888cad0900cbc47da20d247e.jpg",
  },
  {
    name: "Good Girl, Bad Blood",
    price: 1400,
    desc: "A missing local celebrity, a town full of secrets, and a detective who won't stop digging.",
    image: "https://i.pinimg.com/736x/1d/a1/0f/1da10fdae21cb582981372d9cda5eede.jpg",
  },
];

function App() {
  const [page, setPage] = useState("landing");
  const [cartItems, setCartItems] = useState([]);
  const [ageVerified, setAgeVerified] = useState(false);
  const [showAgeModal, setShowAgeModal] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
    setToast(`"${item.name}" added to cart`);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  };

  const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCheckout = () => {
    alert("🎉 Order placed! Thanks for shopping with The Forbidden Chapter.");
    setCartItems([]);
    setPage("landing");
  };

  return (
    <div className="app-frame">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap');

        * { box-sizing: border-box; }

        html, body {
          margin: 0;
          min-height: 100%;
          background-color: #050404;
          background-image:
            linear-gradient(180deg, rgba(5,4,4,0.55) 0%, rgba(5,4,4,0.88) 100%),
            url('${CARD_BACKDROP_IMAGE}');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .app-frame {
          max-width: 1100px;
          margin: 24px auto;
          padding: 3px;
          border-radius: 30px;
          background: linear-gradient(135deg, #ff8a3d, #ff3f6c 45%, #7b3fff);
          box-shadow: 0 0 90px rgba(255, 63, 108, 0.12);
        }

        .app-shell {
          min-height: 100vh;
          font-family: "Inter", "Segoe UI", sans-serif;
          background: #14100e;
          border-radius: 27px;
          overflow: hidden;
          padding-bottom: 40px;
        }

        /* ---------- Hero ---------- */
        .hero {
          position: relative;
          text-align: center;
          color: #f3ece3;
          padding: 90px 20px 60px;
          overflow: hidden;
          animation: fadeInUp 0.6s ease both;
          background-size: cover;
          background-position: center 30%;
        }
        .hero::before {
          content: "";
          position: absolute;
          top: -80px;
          left: 50%;
          transform: translateX(-50%);
          width: 560px;
          height: 340px;
          background: radial-gradient(closest-side, rgba(255, 63, 108, 0.22), transparent 70%);
          pointer-events: none;
        }
        .hero h1 {
          position: relative;
          font-family: "Playfair Display", Georgia, serif;
          font-size: 52px;
          font-weight: 700;
          margin-bottom: 12px;
          letter-spacing: 1px;
          text-transform: uppercase;
          text-shadow: 0 4px 30px rgba(0, 0, 0, 0.6);
        }
        .hero p {
          position: relative;
          color: #e3d3c6;
          font-style: italic;
          font-size: 17px;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.6);
        }
        .hero-spines {
          position: relative;
          display: flex;
          justify-content: center;
          gap: 4px;
          margin-top: 38px;
          height: 60px;
          align-items: flex-end;
        }
        .hero-spines span {
          display: inline-block;
          width: 12px;
          border-radius: 3px 3px 0 0;
          opacity: 0.6;
        }

        /* ---------- Page transition ---------- */
        .page-fade {
          animation: fadeIn 0.4s ease;
        }

        /* ---------- Scroll reveal ---------- */
        .reveal {
          opacity: 0;
          transform: translateY(34px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* ---------- Toast ---------- */
        .toast {
          position: fixed;
          top: 22px;
          right: 22px;
          z-index: 60;
          background: #1c1512;
          border: 1px solid rgba(255, 138, 61, 0.4);
          color: #f3ece3;
          padding: 13px 20px;
          border-radius: 12px;
          font-size: 14px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5);
          animation: toastIn 0.35s ease;
        }
        @keyframes toastIn {
          from { opacity: 0; transform: translateY(-14px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* ---------- Footer ---------- */
        .site-footer {
          text-align: center;
          margin-top: 30px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          color: #7d7266;
          font-size: 12.5px;
          letter-spacing: 0.3px;
        }

        /* ---------- Shared keyframes ---------- */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="app-shell">
        <Navbar page={page} setPage={setPage} cartCount={cartItems.length} />

        {page === "landing" ? (
          <div className="page-fade">
            <section
              className="hero"
              style={
                HERO_IMAGE
                  ? {
                      backgroundImage: `linear-gradient(180deg, rgba(20,16,14,0.45), rgba(20,16,14,0.96)), url(${HERO_IMAGE})`,
                    }
                  : undefined
              }
            >
              <h1>The Forbidden Chapter</h1>
              <p>Books worth breaking the rules for.</p>
              <div className="hero-spines">
                {["#ff8a3d", "#ff3f6c", "#d8a24a", "#7b3fff", "#e8c9a0", "#a99a8c", "#ff8a3d", "#d8a24a", "#7b3fff", "#ff3f6c"].map(
                  (c, i) => (
                    <span
                      key={i}
                      style={{ background: c, height: `${30 + ((i * 7) % 30)}px` }}
                    />
                  )
                )}
              </div>
            </section>

            <Reveal>
              <ItemList
                title="Fantasy"
                subtitle="Worlds beyond our own."
                items={fantasyBooks}
                addToCart={addToCart}
                locked={false}
              />
            </Reveal>

            <Reveal>
              <ItemList
                title="Romance"
                subtitle="Stories that stay with you."
                items={romanceBooks}
                addToCart={addToCart}
                locked={false}
              />
            </Reveal>

            <Reveal>
              <ItemList
                title="Murder Mystery"
                subtitle="Dark twists, sharper endings."
                items={mysteryBooks}
                addToCart={addToCart}
                locked={!ageVerified}
                onRequestUnlock={() => setShowAgeModal(true)}
              />
            </Reveal>

            <Reveal>
              <Newsletter heroImage={HERO_IMAGE} />
            </Reveal>
          </div>
        ) : (
          <Cart
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            setPage={setPage}
            onCheckout={handleCheckout}
          />
        )}

        {showAgeModal && (
          <AgeGate
            onVerify={() => {
              setAgeVerified(true);
              setShowAgeModal(false);
            }}
            onClose={() => setShowAgeModal(false)}
          />
        )}

        {toast && <div className="toast">🛒 {toast}</div>}

        <footer className="site-footer">
          © {new Date().getFullYear()} rZtech. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default App;