import { wedding as w } from "../config/wedding";
import { I, guestName } from "../components/ui";
// Gerbang gebyok: bingkai + dua daun pintu terpisah (3D), halaman Joglo di balik pintu, lalu kamera masuk.
export default function Cover({ opening, leaving, onOpen }) {
  const g = guestName();
  return (
    <div className={`cover ${opening ? "opening" : ""} ${leaving ? "leaving" : ""}`}>
      <div className="stage">
        <div className="scene">
          <div className="court"><img src={I("gate/courtyard-joglo")} alt="" /><i className="glow" /><i className="fog" /></div>
          <img className="frame" src={I("gate/gebyok-frame")} alt="" fetchPriority="high" />
          <div className="door l"><img src={I("gate/gebyok-door-left")} alt="" /></div>
          <div className="door r"><img src={I("gate/gebyok-door-right")} alt="" /></div>
          <i className="lamp l" /><i className="lamp r" />
        </div>
        <div className="cv-ui">
          <p className="eyebrow">The Wedding Of</p>
          <h1 className="cv-names">{w.groom.nick} <span>&</span> {w.bride.nick}</h1>
          {g && <p className="dear">Kepada Yth. <b>{g}</b></p>}
        </div>
        <div className="cv-btn"><button className="btn" onClick={onOpen} disabled={opening}>{opening ? "Membuka…" : "Buka Undangan"}</button></div>
      </div>
    </div>
  );
}
