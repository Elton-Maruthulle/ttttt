import { useState, useRef, useEffect, useMemo } from "react";
import { qa } from "./data/qa";

const MENU_ITEMS = [
  { id: 1, name: "Slaw Wrap & Chips", price: 46.99, desc: "Chicken Strips & Coleslaw With Chips", img: "/pics/menu/slaw_wrap_chips.png" },
  { id: 2, name: "Double Up, Chips & 300ml Buddy", price: 89.99, desc: "2 Chicken Burgers With Chips And a 300ml", img: "/pics/menu/double_up_buddy.png" },
  { id: 3, name: "Kids Platter", price: 389.99, desc: "1 Full Chicken, 10 Portions of Pedros Pops, 2 Large Wedges, 2 Slaw Wraps, 2 Kids Burgers & 2 Dips", img: "/pics/menu/kids_platter.png" },
  { id: 4, name: "Full Chicken Paella", price: 146.99, desc: "8 Pieces of Sprinkle Chicken, Basting Sauce & Jumbo Rice", img: "/pics/menu/full_paella.png" },
  { id: 5, name: "1/2 Chicken Paella", price: 76.99, desc: "4 Pieces of Sprinkle Chicken, Basting Sauce & Large Rice", img: "/pics/menu/half_paella.png" },
  { id: 6, name: "1/4 Chicken", price: 29.99, desc: "Flame-grilled 1/4 chicken with our signature basting", img: "/pics/menu/quarter_chicken.png" },
];

const DRINK_ITEMS = [
  { id: 101, name: "300ml Coca-Cola", price: 15.99, desc: "Refreshing classic Coke", img: "https://placehold.co/200x120?text=Coke" },
  { id: 102, name: "300ml Fanta Orange", price: 15.99, desc: "Bubbly fruit flavor", img: "https://placehold.co/200x120?text=Fanta" },
  { id: 103, name: "Still Water", price: 12.99, desc: "500ml Pure water", img: "https://placehold.co/200x120?text=Water" },
];
//odering meneu, munu video, talking to add, start and stop button
const ADS_VIDEOS = [ "/ads/ad7.mp4","/ads/ad7.mp4" ,"/ads/ad1.mp4"];

export default function App() {
  const [status, setStatus] = useState("idle");
  const [isReversed, setIsReversed] = useState(false);
  const [caption, setCaption] = useState("READY TO ASSIST");
  const [showMenu, setShowMenu] = useState(false);
  const [showDrinkUpsell, setShowDrinkUpsell] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const [currentAd, setCurrentAd] = useState(null);
  const [transcript, setTranscript] = useState("");

  const recognitionRef = useRef(null);
  const currentAudioRef = useRef(null);
  const idleTimerRef = useRef(null);
  const statusRef = useRef("idle");

  useEffect(() => { statusRef.current = status; }, [status]);

  const videoMap = useMemo(() => [
    { id: "checkout-n", status: "upsell", rev: false, src: "/videos/checkout.mp4" },
    { id: "greeting-n", status: "greeting", rev: false, src: "/videos/greeting.mp4" },
    { id: "idle-n", status: "idle", rev: false, src: "/videos/hologram_idle.mp4" },
    { id: "idle-r", status: "idle", rev: true, src: "/videos/hologram_idle_reversed.mp4" },
    { id: "listening-n", status: "listening", rev: false, src: "/videos/hologram_listening.mp4" },
    { id: "listening-r", status: "listening", rev: true, src: "/videos/hologram_listening_reversed.mp4" },
    { id: "speaking-n", status: "speaking", rev: false, src: "/videos/hologram_talking.mp4" },
    { id: "speaking-r", status: "speaking", rev: true, src: "/videos/hologram_talking_reversed.mp4" },
  ], []);

  const playAudio = (audioSrc) => {
    if (!audioSrc) return;
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
    }
    const audio = new Audio(audioSrc);
    currentAudioRef.current = audio;
    audio.onplay = () => { 
      if (!["greeting", "upsell"].includes(statusRef.current)) setStatus("speaking"); 
      setIsReversed(false); 
    };
    audio.onended = () => { 
      setStatus("idle"); 
      setIsReversed(false); 
      currentAudioRef.current = null; 
    };
    audio.play().catch(err => console.error("Audio playback error:", err));
  };

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window)) return;
    if (currentAudioRef.current) { currentAudioRef.current.pause(); currentAudioRef.current = null; }
    recognitionRef.current = new window.webkitSpeechRecognition();
    recognitionRef.current.lang = "en-ZA"; 
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.onstart = () => { setStatus("listening"); setIsReversed(false); setCaption("Listening..."); };
    recognitionRef.current.onresult = (event) => {
      let currentTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) { currentTranscript += event.results[i][0].transcript; }
      setTranscript(currentTranscript);
      setCaption(currentTranscript);
    };
    recognitionRef.current.start();
  };

  const stopAndProcess = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      handleLogic(transcript.toLowerCase());
      setTranscript("");
    }
  };

  const handleLogic = (input) => {
    const cleanInput = input.trim().toLowerCase();
    if (!cleanInput) return;

    const isCheckoutIntent = ["checkout", "check out", "pay now", "i'm done", "im done", "finish order"].some(v => cleanInput.includes(v));
    if (isCheckoutIntent && cart.length > 0) {
      handleCheckoutAttempt();
      return;
    }

    const isAddIntent = ["add", "take it", "want it", "get it"].some(v => cleanInput.includes(v));
    if (isAddIntent && selectedItem) {
      addToCart(selectedItem);
      if (showDrinkUpsell) {
          setShowDrinkUpsell(false);
          finalizeOrder();
      }
      return;
    }

    const scoredMatches = qa.map(item => {
      let score = 0;
      item.question.forEach(q => {
        if (cleanInput === q.toLowerCase()) score += 10;
        else if (cleanInput.includes(q.toLowerCase())) score += 5;
      });
      return { ...item, score };
    });

    const bestMatch = scoredMatches.sort((a, b) => b.score - a.score)[0];

    if (bestMatch && bestMatch.score > 0) {
      setCaption(bestMatch.answer);
      if (bestMatch.intent === "greeting") {
        setStatus("greeting");
        setIsReversed(false);
      } else {
        playAudio(bestMatch.audio);
      }

      if (bestMatch.intent === "show_menu") setTimeout(() => { setShowMenu(true); setSelectedItem(null); }, 600);
      if (bestMatch.intent === "close_menu") { setShowMenu(false); setSelectedItem(null); }
    } else {
      setCaption("Sorry, I didn't catch that.");
      setStatus("idle");
    }
  };

  const handleCheckoutAttempt = () => {
    const hasDrink = cart.some(item => 
      item.name.toLowerCase().includes("buddy") || 
      item.name.toLowerCase().includes("coke") || 
      item.name.toLowerCase().includes("water") ||
      item.name.toLowerCase().includes("fanta")
    );

    if (!hasDrink) {
      setStatus("upsell");
      setIsReversed(false);
      setCaption("Would you like to add a drink?");
      setShowMenu(false);
    } else {
      finalizeOrder();
    }
  };

  const finalizeOrder = () => {
    const num = Math.floor(100 + Math.random() * 900);
    setOrderNumber(num);
    setShowCheckout(true);
    setShowMenu(false);
    setShowDrinkUpsell(false);
    setSelectedItem(null);
    const goodbye = qa.find(q => q.intent === "close_menu");
    if (goodbye) playAudio(goodbye.audio);
  };

  const addToCart = (item) => {
    setCart(prev => [...prev, item]);
    setSelectedItem(null);
    const cartMatch = qa.find(q => q.intent === "add_to_cart") || qa.find(q => q.question.includes("add to my cart"));
    if (cartMatch) {
      setCaption(cartMatch.answer);
      playAudio(cartMatch.audio);
    }
  };

  const startAds = () => {
    if (ADS_VIDEOS.length === 0) return;
    const randomAd = ADS_VIDEOS[Math.floor(Math.random() * ADS_VIDEOS.length)];
    setCurrentAd(randomAd);
    setStatus("ads");
  };

  const resetIdleTimer = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (statusRef.current === "ads") {
      setStatus("idle");
      setCurrentAd(null);
      setCaption("READY TO ASSIST");
    }
    // Updated threshold to 5 seconds (5000ms)
    idleTimerRef.current = setTimeout(() => { if (statusRef.current === "idle") startAds(); }, 5000);
  };

  useEffect(() => {
    resetIdleTimer();
    const events = ["mousedown", "mousemove", "keypress", "scroll", "touchstart"];
    events.forEach(e => window.addEventListener(e, resetIdleTimer));
    return () => events.forEach(e => window.removeEventListener(e, resetIdleTimer));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.headerCaption}>
        <div style={styles.glassHeader}><p style={styles.headerText}>{caption}</p></div>
      </div>

      {videoMap.map((vid) => (
        <VideoElement 
          key={vid.id}
          src={vid.src}
          active={status === vid.status && isReversed === vid.rev}
          isUnmuted={["greeting", "upsell"].includes(vid.status)}
          onEnded={() => {
            if (status === "ads") startAds();
            else if (status === "greeting") setStatus("idle");
            else if (status === "upsell") {
                setShowDrinkUpsell(true);
                setStatus("listening");
            }
            else setIsReversed(!isReversed);
          }}
          onError={() => setStatus("idle")}
        />
      ))}

      {status === "ads" && currentAd && (
        <video key={currentAd} src={currentAd} autoPlay muted playsInline onEnded={startAds} style={styles.adsVideo} />
      )}

      {cart.length > 0 && !showCheckout && (
        <div style={styles.basketTab} onClick={() => setShowMenu(true)}>🛒 {cart.length}</div>
      )}

      {/* Standard Menu */}
      <div style={{ ...styles.menuContainer, opacity: showMenu ? 1 : 0, transform: showMenu ? "translateY(0)" : "translateY(40px)", pointerEvents: showMenu ? "auto" : "none" }}>
        <h2 style={styles.menuHeader}>PEDROS SELECTION</h2>
        <div className="custom-scrollbar" style={styles.scrollWrapper}>
          {MENU_ITEMS.map(item => (
            <div key={item.id} style={styles.glassCard} onClick={() => { setSelectedItem(item); }}>
              <img src={item.img} alt={item.name} style={styles.cardImg} />
              <div style={styles.cardInfo}>
                <h3 style={styles.itemTitle}>{item.name}</h3>
                <span style={styles.itemPrice}>R{item.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{display: 'flex', gap: '10px'}}>
            <button onClick={() => setShowMenu(false)} style={styles.closeBtn}>CLOSE</button>
            {cart.length > 0 && <button onClick={handleCheckoutAttempt} style={styles.checkoutBtn}>CHECKOUT</button>}
        </div>
      </div>

      {/* Drink Upsell Menu */}
      <div style={{ ...styles.menuContainer, opacity: showDrinkUpsell ? 1 : 0, transform: showDrinkUpsell ? "translateY(0)" : "translateY(40px)", pointerEvents: showDrinkUpsell ? "auto" : "none" }}>
        <h2 style={styles.menuHeader}>ADD A DRINK?</h2>
        <div className="custom-scrollbar" style={styles.scrollWrapper}>
          {DRINK_ITEMS.map(item => (
            <div key={item.id} style={styles.glassCard} onClick={() => { setSelectedItem(item); }}>
              <img src={item.img} alt={item.name} style={styles.cardImg} />
              <div style={styles.cardInfo}>
                <h3 style={styles.itemTitle}>{item.name}</h3>
                <span style={styles.itemPrice}>R{item.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{display: 'flex', gap: '10px'}}>
            <button onClick={() => { setShowDrinkUpsell(false); finalizeOrder(); }} style={styles.closeBtn}>NO THANKS, CHECKOUT</button>
        </div>
      </div>

      {selectedItem && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <img src={selectedItem.img} alt={selectedItem.name} style={styles.modalImg} />
            <h2 style={styles.modalTitle}>{selectedItem.name}</h2>
            <button style={styles.actionButton} onClick={() => addToCart(selectedItem)}>ADD R{selectedItem.price}</button>
            <button onClick={() => setSelectedItem(null)} style={styles.modalClose}>BACK</button>
          </div>
        </div>
      )}

      {showCheckout && (
        <div style={styles.modalOverlay}>
          <div style={{...styles.modalContent, border: '2px solid #ff0000'}}>
            <h1 style={{fontSize: '3.5rem', margin: '0', color: '#ff0000'}}>#{orderNumber}</h1>
            <p style={{fontWeight: 'bold'}}>ORDER NUMBER</p>
            <button onClick={() => {setCart([]); setShowCheckout(false); setOrderNumber(null); setCaption("READY TO ASSIST");}} style={styles.actionButton}>DONE</button>
          </div>
        </div>
      )}

      <div style={styles.controlsRight}>
        {status !== "listening" ? (
          <button onClick={startListening} style={styles.micBtn}>
            <svg viewBox="0 0 24 24" width="32" height="32" fill="white">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
          </button>
        ) : (
          <button onClick={stopAndProcess} style={styles.finishBtn}>
             <div style={styles.recordDot} /> FINISH
          </button>
        )}
      </div>

      <style>{`
        @keyframes pulse { 0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,0,0,0.7); } 70% { transform: scale(1.1); box-shadow: 0 0 0 15px rgba(255,0,0,0); } 100% { transform: scale(1); } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        .custom-scrollbar::-webkit-scrollbar { height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #ff0000; border-radius: 10px; }
      `}</style>
    </div>
  );
}

const VideoElement = ({ src, active, isUnmuted, onEnded, onError }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (active && ref.current) { 
      ref.current.currentTime = 0; 
      ref.current.play().catch(() => onError && onError()); 
    } else if (ref.current) { 
      ref.current.pause(); 
    }
  }, [active]);

  return (
    <video 
      ref={ref} 
      src={src} 
      muted={!isUnmuted}
      playsInline 
      onEnded={onEnded} 
      onError={onError} 
      style={{ ...styles.videoBase, display: active ? "block" : "none", zIndex: active ? 10 : 1 }} 
    />
  );
};

const styles = {
  container: { height: "100vh", width: "100vw", backgroundColor: "#fff", overflow: "hidden", position: "relative", display: "flex", justifyContent: "center", userSelect: "none", fontFamily: "'Inter', sans-serif" },
  videoBase: { position: "absolute", height: "100vh", width: "auto", top: 0, objectFit: "contain" },
  adsVideo: { position: "absolute", height: "100vh", width: "100vw", top: 0, left: 0, objectFit: "cover", zIndex: 600, backgroundColor: "#000" },
  headerCaption: { position: "absolute", top: "4vh", width: "100%", display: "flex", justifyContent: "center", zIndex: 700 },
  glassHeader: { width: "85%", background: "rgba(255, 255, 255, 0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255, 0, 0, 0.2)", borderRadius: "15px", padding: "15px 25px", textAlign: "center" },
  headerText: { margin: 0, color: "#000", fontSize: "1rem", fontWeight: "600", textTransform: "uppercase" },
  controlsRight: { position: "absolute", right: "6vw", top: "50%", transform: "translateY(-50%)", zIndex: 900 },
  micBtn: { width: "85px", height: "85px", borderRadius: "50%", backgroundColor: "#ff0000", border: "none", cursor: "pointer", boxShadow: "0 10px 30px rgba(255,0,0,0.4)" },
  finishBtn: { display: "flex", alignItems: "center", gap: "10px", padding: "20px 35px", backgroundColor: "#ff0000", color: "#fff", border: "none", borderRadius: "40px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" },
  recordDot: { width: "12px", height: "12px", backgroundColor: "#fff", borderRadius: "50%", animation: "blink 1s infinite" },
  menuContainer: { position: "absolute", zIndex: 150, top: "45%", width: "100vw", display: "flex", flexDirection: "column", alignItems: "center", transition: "all 0.6s ease-out" },
  menuHeader: { color: "#000", fontSize: "0.7rem", letterSpacing: "0.4em", marginBottom: "10px", opacity: 0.5 },
  scrollWrapper: { display: "flex", gap: "20px", padding: "10px 10vw 30px", width: "100vw", overflowX: "auto" },
  glassCard: { minWidth: "200px", background: "white", border: "1px solid #eee", borderRadius: "15px", overflow: "hidden", boxShadow: "0 10px 20px rgba(0,0,0,0.05)" },
  cardImg: { width: "100%", height: "120px", objectFit: "cover" },
  cardInfo: { padding: "12px" },
  itemTitle: { margin: 0, fontSize: "0.9rem", color: "#333", fontWeight: "bold" },
  itemPrice: { fontWeight: "bold", color: "#ff0000" },
  basketTab: { position: "absolute", top: "4vh", left: "6vw", zIndex: 200, background: "#000", color: "#fff", padding: "18px", borderRadius: "50%", cursor: "pointer" },
  modalOverlay: { position: "absolute", inset: 0, backgroundColor: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", zIndex: 800, display: "flex", justifyContent: "center", alignItems: "center" },
  modalContent: { width: "320px", background: "#fff", borderRadius: "25px", padding: "30px", textAlign: "center", boxShadow: "0 25px 50px rgba(0,0,0,0.15)" },
  modalImg: { width: "100%", height: "180px", objectFit: "cover", borderRadius: "15px" },
  modalTitle: { fontSize: "1.5rem", margin: "15px 0 5px" },
  actionButton: { width: "100%", padding: "15px", backgroundColor: "#ff0000", color: "#fff", borderRadius: "15px", border: "none", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" },
  modalClose: { marginTop: "15px", background: "none", border: "none", color: "#999", cursor: "pointer", fontSize: "0.8rem" },
  closeBtn: { padding: "12px 25px", borderRadius: "10px", border: "1px solid #ddd", background: "white", fontSize: "0.8rem" },
  checkoutBtn: { padding: "12px 25px", borderRadius: "10px", background: "#000", color: "#fff", border: "none", fontWeight: "bold", fontSize: "0.8rem" },
};