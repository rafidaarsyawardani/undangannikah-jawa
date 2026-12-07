import { wedding as w } from "../config/wedding";
const stamp = (d, t) => d.replaceAll("-", "") + "T" + t.replace(":", "") + "00";
const name = `${w.groom.nick} & ${w.bride.nick}`;
const desc = (ev) => `Undangan pernikahan ${name} - ${ev.title}`;
export const gcalUrl = (ev) => "https://calendar.google.com/calendar/render?" + new URLSearchParams({
  action: "TEMPLATE", text: `${ev.title} ${name}`, dates: `${stamp(ev.date, ev.start)}/${stamp(ev.date, ev.end)}`, ctz: "Asia/Jakarta",
  location: `${ev.place}, ${ev.address}`, details: desc(ev) }).toString();
export function downloadIcs(ev) {
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//UndanganJawa//ID", "BEGIN:VEVENT", `UID:${ev.id}-${ev.date}@undangan`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`, `DTSTART;TZID=Asia/Jakarta:${stamp(ev.date, ev.start)}`, `DTEND;TZID=Asia/Jakarta:${stamp(ev.date, ev.end)}`,
    `SUMMARY:${ev.title} ${name}`, `LOCATION:${ev.place}, ${ev.address}`, `DESCRIPTION:${desc(ev)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = `${ev.id}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
