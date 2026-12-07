import { motion } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, Corners, Reveal, PhotoArch, EASE } from "../components/ui";
export default function Closing() {
  const grow = (from, d = 0) => ({ initial: { opacity: 0, scale: 0.6, ...from }, whileInView: { opacity: 1, scale: 1, x: 0, y: 0 }, viewport: { once: true }, transition: { duration: 2.4, delay: d, ease: EASE } });
  return (
    <section id="closing" className="sec closing">
      <Corners />
      <motion.div className="c-way l" {...grow({ x: -80 }, 0.2)}><motion.img src={I("wayang/wayang-pria")} alt="" animate={{ rotate: [-1.2, 1.2, -1.2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "50% 100%" }} /></motion.div>
      <motion.div className="c-way r" {...grow({ x: 80 }, 0.5)}><motion.img src={I("wayang/wayang-wanita")} alt="" animate={{ rotate: [1.2, -1.2, 1.2] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "50% 100%" }} /></motion.div>
      <motion.img className="c-gun" src={I("ornaments/gunungan")} alt="" initial={{ y: 110, opacity: 0, scale: 0.7 }} whileInView={{ y: 0, opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.6, delay: 0.3, ease: EASE }} />
      <div className="inner">
        <PhotoArch className="small" src={w.closingPhoto} pos="50% 30%" />
        <Reveal delay={0.1} v="zoom"><p className="eyebrow">Terima kasih atas doa dan kehadiran Anda</p>
          <h2 className="h-name sm2">{w.groom.nick} <span className="amp2">&</span> {w.bride.nick}</h2>
          <p className="dt">{w.dateText}</p><p className="soft tag">{w.hashtag}</p>
          <p className="soft it">Wassalamu’alaikum Warahmatullahi Wabarakatuh</p></Reveal>
      </div>
    </section>
  );
}
