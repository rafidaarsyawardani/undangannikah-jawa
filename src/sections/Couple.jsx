import { motion } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, Corners, Reveal, Title, EASE } from "../components/ui";

const Ig = ({ u }) => u ? (
  <a className="ig" href={`https://instagram.com/${u}`} target="_blank" rel="noreferrer">
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>
    <span>@{u}</span>
  </a>
) : null;

// Pigura ukir (dari bingkai emas Anda): foto berada DI DALAM bingkai, bunga & melati menyatu dengan bingkai
// sehingga tidak ada hiasan yang terpisah / mengambang.
const Portrait = ({ c, side, pos, role }) => (
  <div className={`portrait ${side}`}>
    <motion.div className="pframe" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div className="pframe-photo" variants={{ hide: { opacity: 0 }, show: { opacity: 1 } }} transition={{ duration: 1.4 }}>
        <motion.img src={c.photo} alt={c.nick} style={{ objectPosition: pos }} variants={{ hide: { scale: 1.4 }, show: { scale: 1 } }} transition={{ duration: 2.8, ease: EASE }} />
      </motion.div>
      <motion.img className="pframe-img" src={I("frames/frame-carved")} alt="" draggable="false"
        variants={{ hide: { opacity: 0, scale: 0.86, y: 40 }, show: { opacity: 1, scale: 1, y: 0 } }} transition={{ type: "spring", stiffness: 60, damping: 15, mass: 1, opacity: { duration: 1 } }} />
      <i className="pframe-shine" />
    </motion.div>
    <Reveal delay={0.3} v="zoom" className="pf-text">
      <span className="role">{role}</span>
      <h3 className="script">{c.nick}</h3><b className="pname">{c.full}</b><small>{c.parents}</small><Ig u={c.instagram} />
    </Reveal>
  </div>
);

export default function Couple() {
  return (
    <>
      <section id="salam" className="sec quote-sec">
        <Corners />
        <div className="inner qinner">
          <Title kicker="Bismillahirrahmanirrahim" text="Salam Bahagia" />
          <Reveal v="zoom" delay={0.1} className="qcard">
            <p className="quote">“{w.quote}”</p><p className="soft it">{w.quoteSrc}</p>
          </Reveal>
        </div>
      </section>
      <section id="mempelai" className="sec couple">
        <Corners />
        <div className="inner">
          <Title kicker="Dengan memohon rahmat Allah SWT" text="Kedua Mempelai" />
          <Portrait c={w.groom} side="l" pos="center 12%" role="Mempelai Pria" />
          <Reveal v="pop" className="medal"><motion.span className="script" initial={{ rotate: -200, scale: 0.3 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 60, damping: 10, delay: 0.25 }}>&amp;</motion.span></Reveal>
          <Portrait c={w.bride} side="r" pos="center 26%" role="Mempelai Wanita" />
        </div>
      </section>
    </>
  );
}
