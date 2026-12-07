import { useEffect, useState } from "react";
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
const ITEMS = [
  ["home", "Home", <path key="a" d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />],
  ["mempelai", "Mempelai", <path key="a" d="M12 21s-7-4.6-9-9.2C1.6 8 4 5 7 5c2 0 3.5 1 5 3 1.5-2 3-3 5-3 3 0 5.4 3 4 6.8C19 16.4 12 21 12 21z" />],
  ["acara", "Acara", <g key="a"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></g>],
  ["galeri", "Galeri", <g key="a"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="M21 16l-5-5-9 9" /></g>],
  ["rsvp", "RSVP", <g key="a"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></g>],
  ["hadiah", "Hadiah", <g key="a"><rect x="3" y="8" width="18" height="13" rx="1" /><path d="M12 8v13M3 12h18M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0" /></g>],
];
// section lain ikut menyorot menu terdekat
const ALIAS = { savedate: "acara", story: "galeri", live: "galeri", wishes: "rsvp", closing: "hadiah" };
export default function BottomNav() {
  const [act, setAct] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAct(ALIAS[e.target.id] || e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    [...ITEMS.map(([id]) => id), ...Object.keys(ALIAS)].forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="bnav">
      {ITEMS.map(([id, label, icon]) => (
        <button key={id} className={act === id ? "act" : ""} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} aria-label={label}>
          <svg viewBox="0 0 24 24" width="20" height="20" {...P}>{icon}</svg><span>{label}</span></button>))}
    </nav>
  );
}
