import { useState, useEffect } from "react";
import { wedding as w } from "../config/wedding";
import { I, Corners, Reveal, Title } from "../components/ui";
import { submit, listWishes } from "../services/api";

// RSVP + Ucapan dalam SATU formulir: nama, kehadiran, jumlah tamu, ucapan & doa
export default function RSVP() {
  const [f, setF] = useState({ name: "", status: "hadir", guests: 1, message: "", website: "" });
  const [st, setSt] = useState({ s: "idle", m: "" });
  const [list, setList] = useState([]);
  const load = () => listWishes(0, 8).then(setList).catch(() => {});
  useEffect(() => { load(); }, []);
  if (!w.features.rsvp) return null;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = async () => {
    setSt({ s: "load", m: "" });
    try {
      await submit("rsvp", f);
      if (f.message.trim().length >= 3) await submit("wishes", f).catch(() => {});
      setSt({ s: "ok", m: "Terima kasih, konfirmasi dan doa Anda sudah kami terima." });
      setF({ ...f, name: "", message: "" }); load();
    } catch (e) { setSt({ s: "err", m: e.message }); }
  };
  return (
    <section id="rsvp" className="sec rsvp">
      <Corners />
      <div className="inner">
        <Title kicker="Konfirmasi Kehadiran & Doa Restu" text="RSVP & Ucapan" />
        <Reveal v="zoom" className="panel form">
          <input placeholder="Nama" maxLength={60} value={f.name} onChange={set("name")} />
          <select value={f.status} onChange={set("status")}><option value="hadir">Hadir</option><option value="tidak">Tidak Hadir</option><option value="ragu">Masih Ragu</option></select>
          <select value={f.guests} onChange={set("guests")}>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} orang</option>)}</select>
          <textarea rows="4" maxLength={300} placeholder="Tulis ucapan & doa untuk kedua mempelai" value={f.message} onChange={set("message")} />
          <input className="hp" tabIndex="-1" autoComplete="off" value={f.website} onChange={set("website")} aria-hidden="true" />
          <button className="btn" disabled={st.s === "load"} onClick={send}>{st.s === "load" ? "Mengirim..." : "Kirim Konfirmasi"}</button>
          {st.m && <small className={st.s === "ok" ? "okmsg" : "errmsg"}>{st.m}</small>}
        </Reveal>
        <div className="wlist">{list.map((x, i) => <Reveal key={i} className="wish"><b>{x.name}</b><p>{x.message}</p></Reveal>)}</div>
      </div>
    </section>
  );
}
