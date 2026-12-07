import { motion } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, Corners, EASE, Letters, guestName } from "../components/ui";

const D0 = 0.3;   // dekorasi tumbuh satu per satu begitu cover memudar
const F0 = 2.4;   // tulisan mulai setelah dekorasi mulai terlihat
// Hero: latar utama tetap di belakang; dekorasi tumbuh di bagian BAWAH & pinggir saja (tidak menyentuh area tulisan)
export default function Hero({ go }) {
  const g = guestName();
  const L = (src, cls, d, from, sway = 0, flip = false, oy = "100%", dur = 2.6) => (
    <motion.div className={`h-l ${cls}`} initial={{ opacity: 0, scale: 0.55, ...from }} animate={go ? { opacity: 1, x: 0, y: 0, scale: 1 } : {}} transition={{ duration: dur, delay: D0 + d, ease: EASE }}>
      <motion.img src={src} alt="" draggable="false" style={{ scaleX: flip ? -1 : 1, transformOrigin: `50% ${oy}` }}
        animate={go && sway ? { rotate: [-sway, sway, -sway] } : {}} transition={{ duration: 6 + d, repeat: Infinity, ease: "easeInOut" }} />
    </motion.div>
  );
  const A = (d, dur = 1.6) => ({ initial: { opacity: 0, y: 14 }, animate: go ? { opacity: 1, y: 0 } : {}, transition: { duration: dur, delay: F0 + d, ease: EASE } });
  return (
    <section id="home" className="sec hero">
      <Corners />
      {L(I("florals/banana-leaf-left"), "hl-bl", 0, { x: -50, y: 40 }, 0.8, false, "0% 100%")}
      {L(I("florals/banana-leaf-right"), "hl-br", 0.4, { x: 50, y: 40 }, 0.8, false, "100% 100%")}
      {L(I("florals/hibiscus-cluster-a"), "hl-hl", 0.9, { y: 70 }, 0.8, false, "0% 100%")}
      {L(I("florals/hibiscus-cluster-b"), "hl-hr", 1.3, { y: 70 }, 0.8, true, "100% 100%")}
      {L(I("ornaments/gunungan"), "h-gun", 1.0, { y: 150 }, 0, false, "50% 100%", 3.2)}
      {L(I("wayang/wayang-pria"), "h-way l", 2.0, { x: -90 }, 0.9, false, "50% 100%", 3)}
      {L(I("wayang/wayang-wanita"), "h-way r", 2.6, { x: 90 }, 0.9, false, "50% 100%", 3)}
      <div className="h-txt">
        <motion.p className="eyebrow" initial={{ opacity: 0, letterSpacing: "0.5em", y: 12 }} animate={go ? { opacity: 1, letterSpacing: "0.12em", y: 0 } : {}} transition={{ duration: 2.2, delay: F0, ease: EASE }}>The Wedding Of</motion.p>
        <h1 className="h-name hn">
          <Letters text={w.groom.nick} d={F0 + 0.6} on={go} />
          <motion.span className="h-amp" initial={{ opacity: 0, scale: 0, rotate: -220 }} animate={go ? { opacity: 1, scale: 1, rotate: 0 } : {}} transition={{ type: "spring", stiffness: 70, damping: 9, delay: F0 + 1.3 }}>&amp;</motion.span>
          <Letters text={w.bride.nick} d={F0 + 1.7} on={go} />
        </h1>
        <motion.img className="h-div" src={I("ornaments/carved-crest")} alt="" initial={{ opacity: 0, scaleX: 0.1 }} animate={go ? { opacity: 1, scaleX: 1 } : {}} transition={{ duration: 1.6, delay: F0 + 2.4, ease: EASE }} />
        <motion.p className="dt" initial={{ opacity: 0, letterSpacing: "0.5em", y: 14 }} animate={go ? { opacity: 1, letterSpacing: "0.1em", y: 0 } : {}} transition={{ duration: 1.8, delay: F0 + 2.6, ease: EASE }}>{w.dateText}</motion.p>
        {g && <motion.p className="dear" {...A(3.1)}>Kepada Yth. <b>{g}</b></motion.p>}
        <motion.div className="scrollhint" initial={{ opacity: 0, y: 10 }} animate={go ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.4, delay: F0 + 3.6 }}>
          <span>Scroll ke bawah</span>
          <i className="mouse"><b /></i>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8l6 6 6-6" /></svg>
        </motion.div>
      </div>
    </section>
  );
}
