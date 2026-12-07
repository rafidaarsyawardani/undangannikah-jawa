import { I, LITE } from "./ui";
// Partikel cahaya kuningan + burung sesekali. Hanya transform/opacity; jumlah dibatasi.
const dust = Array.from({ length: LITE ? 8 : 16 }, (_, i) => ({ left: (i * 53) % 100, sz: 3 + (i % 4), dur: 14 + (i % 6) * 3, delay: (i * 1.7) % 12 }));
export default function Ambient({ active }) {
  if (!active) return null;
  return (
    <div className="ambient" aria-hidden="true">
      {dust.map((d, i) => <i key={i} className="gdust" style={{ left: `${d.left}%`, width: d.sz, height: d.sz, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }} />)}
      <div className="bird" style={{ top: "24%", animationDelay: "18s" }}><img src={I("birds/bird-left")} alt="" /></div>
      <div className="bird rev" style={{ top: "58%", animationDelay: "44s" }}><img src={I("birds/bird-right")} alt="" /></div>
    </div>
  );
}
