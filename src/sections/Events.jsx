import { wedding as w } from "../config/wedding";
import { gcalUrl } from "../services/calendar";
import { I, Corners, Reveal, Title } from "../components/ui";
import { motion } from "motion/react";
export default function Events() {
  return (
    <section id="acara" className="sec events">
      <Corners />
      <div className="inner">
        <Title kicker="Rangkaian Acara" text="Akad & Resepsi" />
        <Reveal><img className="pendopo" src={I("architecture/pendopo")} alt="" loading="lazy" /></Reveal>
        {w.events.map((e) => (
          <Reveal key={e.id} v="zoom" className="card">
            <svg className="draw" viewBox="0 0 100 100" preserveAspectRatio="none"><motion.rect x="1" y="1" width="98" height="98" rx="4" fill="none" stroke="#BC9256" strokeWidth="1.4" vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: "easeInOut" }} /></svg>
            <h3 className="evt">{e.title}</h3><p className="soft">{e.dayText}</p><p className="time">{e.timeText}</p>
            <p className="place">{e.place}</p><p className="soft sm">{e.address}</p>
            <div className="btns"><a className="btn" href={e.maps} target="_blank" rel="noreferrer">Buka Google Maps</a>
              <a className="btn ghost" href={gcalUrl(e)} target="_blank" rel="noreferrer">Tambahkan ke Kalender</a></div>
          </Reveal>))}
      </div>
    </section>
  );
}
