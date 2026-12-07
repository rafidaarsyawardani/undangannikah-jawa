import { useState } from "react";
import { wedding as w } from "../config/wedding";
import { I, Corners, Reveal, Title } from "../components/ui";
export default function WeddingGift() {
  const [c, setC] = useState("");
  if (!w.features.gift) return null;
  const copy = (n) => { navigator.clipboard?.writeText(n); setC(n); setTimeout(() => setC(""), 1800); };
  return (
    <section id="hadiah" className="sec giftsec">
      <Corners />
      <div className="inner">
        <Title kicker="Tanda Kasih" text="Wedding Gift" />
        <Reveal v="zoom" className="soft">Kehadiran dan doa restu Anda sudah menjadi hadiah terindah bagi kami. Namun bila ingin memberi tanda kasih, dapat melalui:</Reveal>
        {w.gifts.map((g) => (
          <Reveal key={g.bank + g.number} v="zoom" className="gift"><span className="bank">{g.bank}</span><h3>{g.number}</h3><small>a.n. {g.name}</small>
            <button className="btn sm" onClick={() => copy(g.number)}>{c === g.number ? "Tersalin ✓" : "Salin Nomor"}</button></Reveal>))}
        {w.qris && <Reveal v="zoom" className="gift"><span className="bank">QRIS</span><img className="qris" src={w.qris} alt="QRIS" loading="lazy" /></Reveal>}
        {w.shipping?.address && <Reveal v="zoom" className="gift"><span className="bank">Kirim Hadiah</span><b>{w.shipping.name}</b><small>{w.shipping.address}</small>{w.shipping.phone && <small>{w.shipping.phone}</small>}</Reveal>}
      </div>
    </section>
  );
}
