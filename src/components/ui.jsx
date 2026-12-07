import { createContext, useContext, useRef, useState, useEffect } from "react";
import { motion, useReducedMotion, useInView, useScroll, useTransform } from "motion/react";
import { wedding as w } from "../config/wedding";

export const EASE = [0.22, 1, 0.36, 1];
export const I = (n) => (/\.(jpe?g|png|webp|avif|gif|svg)$/i.test(n) ? `/images/${n}` : `/images/${n}.webp`);
export const guestName = () => (new URLSearchParams(location.search).get("to") || "").replace(/[<>]/g, "").slice(0, 60);

// Mode ringan untuk HP low-end: tanpa blur, partikel lebih sedikit
export const LITE = typeof navigator !== "undefined" && (/Android/i.test(navigator.userAgent) || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4);
if (LITE && typeof document !== "undefined") document.documentElement.classList.add("lite");

const nb = (o) => { if (!LITE) return o; const { filter, ...r } = o; return r; };

// ===== Animasi masuk ala undangan sage: dari kecil ke besar, pegas, blur memudar (blur dimatikan di Android) =====
const SOFT = { type: "spring", stiffness: 70, damping: 16, mass: 1 };
const SPRING = { type: "spring", stiffness: 110, damping: 15, mass: 0.9 };
const VARS = {
  rise: { from: { opacity: 0, y: 44, scale: 0.96, filter: "blur(10px)" }, tr: { ...SOFT, opacity: { duration: 0.9 }, filter: { duration: 1.1 } } },
  zoom: { from: { opacity: 0, y: 36, scale: 0.55, filter: "blur(10px)" }, tr: { ...SPRING, opacity: { duration: 0.7 }, filter: { duration: 0.9 } } },
  pop: { from: { opacity: 0, scale: 0.2, rotate: -14, filter: "blur(6px)" }, tr: { type: "spring", stiffness: 160, damping: 11, mass: 0.8, opacity: { duration: 0.5 }, filter: { duration: 0.7 } } },
  fade: { from: { opacity: 0 }, tr: { duration: 1.2 } },
};
export const Reveal = ({ children, delay = 0, y, x = 0, v = "rise", className = "", style, onClick }) => {
  const k = VARS[v] || VARS.rise;
  return (
    <motion.div className={className} style={style} onClick={onClick} initial={{ ...nb(k.from), x, ...(y != null ? { y } : {}) }}
      whileInView={nb({ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, filter: "blur(0px)" })}
      viewport={{ once: true, amount: 0.2 }} transition={{ ...k.tr, delay }}>{children}</motion.div>
  );
};

// Ornamen: tumbuh dari titik pangkal (kecil -> besar, sedikit berputar), lalu bergoyang pelan.
// className berawalan tl/tr/bl/br (sudut) atau tc/bc (tengah). Titik pangkal bisa diganti lewat `origin` ("x% y%").
const OFF = { top: { y: -40 }, bottom: { y: 40 }, left: { x: -60 }, right: { x: 60 }, none: {} };
const ORG = { tl: ["0%", "0%"], tr: ["100%", "0%"], bl: ["0%", "100%"], br: ["100%", "100%"], tc: ["50%", "0%"], bc: ["50%", "100%"] };
export const Flora = ({ src, className = "tl", from = "top", delay = 0, sway = 1.2, flip, style, origin, rot, par = 6 }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -4% 0px" }); // pemicu di pembungkus yang diam (bukan elemen yang sedang bergeser)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const py = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [par, -par]); // parallax: ornamen bergeser sedikit berlawanan dengan arah gulir
  const [ox, oy] = origin ? origin.split(" ") : ORG[className.split(" ")[0]] || ["50%", "100%"];
  const r0 = rot ?? (ox === "100%" ? 10 : ox === "0%" ? -10 : 0);
  return (
    <motion.div ref={ref} className={`flora ${className}`} style={{ ...style, y: py }}>
      <motion.div style={{ transformOrigin: `${ox} ${oy}` }} initial={{ opacity: 0, scale: 0.4, rotate: r0, ...OFF[from] }} animate={inView ? { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 } : undefined}
        transition={{ type: "spring", stiffness: 38, damping: 13, mass: 1.2, delay, opacity: { duration: 1.2, delay } }}>
        <motion.img src={src} alt="" draggable="false" loading="lazy" decoding="async" style={{ scaleX: flip ? -1 : 1, originX: ox, originY: oy }}
          animate={sway && !reduce ? { rotate: [-sway, sway, -sway] } : undefined} transition={{ duration: 6 + (delay % 3), repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>
    </motion.div>
  );
};

// Judul: kicker melebar, judul naik dari balik topeng, ukiran memanjang
export const Title = ({ kicker, text }) => (
  <motion.div className="title" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.28 }}>
    {kicker && <motion.span className="kicker" variants={{ hide: { opacity: 0, letterSpacing: "0.5em", y: 10 }, show: { opacity: 1, letterSpacing: "0.06em", y: 0 } }} transition={{ duration: 1.5, ease: EASE }}>{kicker}</motion.span>}
    <span className="title-mask"><motion.h2 className="script" variants={{ hide: { y: "110%", rotate: 3, opacity: 0 }, show: { y: "0%", rotate: 0, opacity: 1 } }} transition={{ duration: 1.5, ease: EASE }}>{text}</motion.h2></span>
    <motion.img className="divider" src={I("ornaments/carved-crest")} alt="" loading="lazy" variants={{ hide: { opacity: 0, scaleX: 0.1 }, show: { opacity: 1, scaleX: 1 } }} transition={{ duration: 1.4, ease: EASE }} />
  </motion.div>
);

// Teks dipecah per huruf: tiap huruf muncul kecil -> besar bergantian
export const Letters = ({ text, d = 0, step = 0.1, on = true }) => (
  <span className="nm" aria-label={text}>
    {[...text].map((ch, i) => (
      <motion.span key={i} aria-hidden="true" style={{ display: "inline-block" }} initial={{ opacity: 0, y: 34, scale: 0.4, rotate: -8, ...(LITE ? {} : { filter: "blur(8px)" }) }}
        animate={on ? { opacity: 1, y: 0, scale: 1, rotate: 0, ...(LITE ? {} : { filter: "blur(0px)" }) } : {}} transition={{ type: "spring", stiffness: 120, damping: 11, delay: d + i * step, opacity: { duration: 0.6, delay: d + i * step }, filter: { duration: 0.8, delay: d + i * step } }}>{ch}</motion.span>
    ))}
  </span>
);

// Foto lengkung: membesar pelan di dalam bingkainya
export const PhotoArch = ({ src, alt = "", delay = 0, onClick, className = "", pos }) => (
  <Reveal delay={delay} v="zoom" className={`arch ${className}`}><div className="arch-in" onClick={onClick}>
    <motion.img src={src} alt={alt} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} initial={{ scale: 1.35 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: EASE, delay: delay + 0.1 }} /></div></Reveal>
);

export function useCountdown() {
  const [t, setT] = useState({ Hari: 0, Jam: 0, Menit: 0, Detik: 0 });
  useEffect(() => {
    const target = new Date(w.date);
    const f = () => { const d = Math.max(0, target - Date.now()); setT({ Hari: Math.floor(d / 864e5), Jam: Math.floor(d / 36e5) % 24, Menit: Math.floor(d / 6e4) % 60, Detik: Math.floor(d / 1e3) % 60 }); };
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, []);
  return t;
}
export const Countdown = () => {
  const t = useCountdown();
  return (
    <motion.div className="count" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.5 }} transition={{ staggerChildren: 0.14, delayChildren: 0.2 }}>
      {Object.entries(t).map(([k, v]) => (
        <motion.div key={k} variants={{ hide: { opacity: 0, scale: 0.3, y: 24, rotate: -8 }, show: { opacity: 1, scale: 1, y: 0, rotate: 0 } }} transition={{ type: "spring", stiffness: 180, damping: 12 }}>
          <b>{String(v).padStart(2, "0")}</b><small>{k}</small>
        </motion.div>
      ))}
    </motion.div>
  );
};

// ===== Musik global: satu <audio> untuk seluruh aplikasi, tidak restart antar-section =====
const MusicCtx = createContext(null);
export const useMusic = () => useContext(MusicCtx);
export function MusicProvider({ src, children }) {
  const a = useRef(null), fade = useRef(0);
  const [playing, setPlaying] = useState(false), [blocked, setBlocked] = useState(false);
  const play = async () => {
    const el = a.current; if (!el) return;
    try {
      el.volume = 0; await el.play(); setPlaying(true); setBlocked(false);
      clearInterval(fade.current); let v = 0;
      fade.current = setInterval(() => { v = Math.min(0.7, v + 0.035); el.volume = v; if (v >= 0.7) clearInterval(fade.current); }, 90);
    } catch { setBlocked(true); setPlaying(false); }
  };
  const pause = () => { clearInterval(fade.current); a.current?.pause(); setPlaying(false); };
  return <MusicCtx.Provider value={{ playing, blocked, play, pause, toggle: () => (playing ? pause() : play()) }}>
    <audio ref={a} src={src} loop preload="auto" onError={() => setBlocked(true)} />{children}</MusicCtx.Provider>;
}
export const MusicToggle = () => {
  const { playing, toggle, blocked } = useMusic();
  return <button className={`music ${playing ? "on" : ""} ${blocked ? "blocked" : ""}`} onClick={toggle} aria-label={playing ? "Jeda musik" : "Putar musik"}>
    {playing ? <span className="bars"><i /><i /><i /></span> : <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>}</button>;
};

// Ornamen sudut berukir (diambil dari bingkai emas Anda): selalu menempel di pojok halaman, tidak pernah mengambang.
export const Corners = ({ top = true, bottom = false, width = "31%", delay = 0 }) => {
  const c = (pos, from, org, rot, d) => <Flora key={pos} className={`${pos} cn`} src={I(`frames/corner-${pos}`)} from={from} origin={org} rot={rot} sway={0.5} par={5} delay={delay + d} style={{ width }} />;
  return <>
    {top && [c("tl", "top", "0% 0%", -4, 0), c("tr", "top", "100% 0%", 4, 0.2)]}
    {bottom && [c("bl", "bottom", "0% 100%", 4, 0.3), c("br", "bottom", "100% 100%", -4, 0.5)]}
  </>;
};
