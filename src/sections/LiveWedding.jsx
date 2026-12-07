import { wedding as w } from "../config/wedding";
import { Corners, Reveal, Title } from "../components/ui";
export default function LiveWedding() {
  if (!w.features.live || !w.live.enabled || !w.live.url) return null;
  return (
    <section id="live" className="sec bg-ivory short">
      <Corners />
      <div className="inner"><Title kicker="Siaran Langsung" text={w.live.label} />
        <Reveal v="zoom" className="panel"><p className="soft">{w.live.note}</p>
          <div className="btns"><a className="btn" href={w.live.url} target="_blank" rel="noreferrer">Tonton Live</a></div></Reveal></div>
    </section>
  );
}
