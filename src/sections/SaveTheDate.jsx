import { wedding as w } from "../config/wedding";
import { gcalUrl } from "../services/calendar";
import { I, Corners, Reveal, Title, Countdown } from "../components/ui";
export default function SaveTheDate() {
  const ev = w.events[0];
  return (
    <section id="savedate" className="sec savedate">
      <Corners />
      <div className="inner">
        <Title kicker="Save The Date" text="Hari Bahagia" />
        <Reveal v="zoom"><p className="bigdate">{w.dateText}</p><p className="soft">{ev.dayText}</p></Reveal>
        <Countdown />
        <Reveal className="btns"><a className="btn" href={gcalUrl(ev)} target="_blank" rel="noreferrer">Simpan ke Google Calendar</a></Reveal>
      </div>
    </section>
  );
}
