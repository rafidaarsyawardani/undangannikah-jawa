import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { wedding as b } from "../config/wedding";
import { I, Corners, Reveal, Title } from "../components/ui";
export function Lightbox({ list, idx, setIdx }) {
  const x0 = useRef(0);
  const go = (d) => setIdx((i) => (i + d + list.length) % list.length);
  useEffect(() => {
    if (idx == null) return;
    const k = (e) => { if (e.key === "Escape") setIdx(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [idx]);
  return (
    <AnimatePresence>{idx != null && (
      <motion.div className="lb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIdx(null)}
        onTouchStart={(e) => (x0.current = e.touches[0].clientX)} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
        <button className="lb-x" aria-label="Tutup">✕</button>
        <button className="lb-n l" aria-label="Sebelumnya" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
        <motion.img key={idx} src={list[idx]} alt="" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} onClick={(e) => e.stopPropagation()} />
        <button className="lb-n r" aria-label="Berikutnya" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
      </motion.div>)}</AnimatePresence>
  );
}
export default function Gallery() {
  const [idx, setIdx] = useState(null);
  return (
    <section id="galeri" className="sec gallery">
      <Corners />
      <div className="inner">
        <Title kicker="Momen Berharga" text="Galeri" />
        <div className="masonry">{b.gallery.map((s, i) => (
          <Reveal key={s} delay={(i % 2) * 0.12} v="zoom" className="mi" onClick={() => setIdx(i)}><img src={s} alt={`Foto ${i + 1}`} loading="lazy" decoding="async" /></Reveal>))}</div>
      </div>
      <Lightbox list={b.gallery} idx={idx} setIdx={setIdx} />
    </section>
  );
}
