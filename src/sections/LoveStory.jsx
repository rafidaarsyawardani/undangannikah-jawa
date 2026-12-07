import { wedding as w } from "../config/wedding";
import { I, Corners, Reveal, Title } from "../components/ui";
export default function LoveStory() {
  return (
    <section id="story" className="sec bg-champagne story">
      <Corners />
      <div className="inner">
        <Reveal><img className="pendopo" src={I("architecture/joglo-house")} alt="" loading="lazy" /></Reveal>
        <Title kicker="Perjalanan Cinta" text="Love Story" />
        <div className="tl-line">{w.story.map((s, i) => (
          <Reveal key={i} className="tl-i"><i className="dot" />
            {s.photo && <img src={s.photo} alt="" loading="lazy" decoding="async" />}
            <small>{s.date}</small><h3>{s.title}</h3><p>{s.text}</p></Reveal>))}</div>
      </div>
    </section>
  );
}
