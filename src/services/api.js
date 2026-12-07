// Penyimpanan online lewat Supabase REST. Tanpa env => mode DEMO (localStorage, hanya di browser ini).
const URL_ = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isOnline = Boolean(URL_ && KEY);
const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };
const demo = (k) => { try { return JSON.parse(localStorage.getItem("demo_" + k)) || []; } catch { return []; } };
const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

export function validate(kind, f) {
  if (f.website) return "spam"; // honeypot
  const name = clean(f.name, 60);
  if (name.length < 2) return "Nama minimal 2 karakter.";
  if (kind === "wishes" && clean(f.message, 300).length < 3) return "Ucapan terlalu pendek.";
  return "";
}
const throttled = (k) => Date.now() - Number(localStorage.getItem("t_" + k) || 0) < 30000;

export async function submit(kind, f) {
  const err = validate(kind, f); if (err) throw new Error(err);
  if (throttled(kind)) throw new Error("Mohon tunggu sebentar sebelum mengirim lagi.");
  const row = kind === "rsvp"
    ? { name: clean(f.name, 60), status: ["hadir", "tidak", "ragu"].includes(f.status) ? f.status : "hadir", guests: Math.min(10, Math.max(1, Number(f.guests) || 1)), message: clean(f.message, 300) }
    : { name: clean(f.name, 60), message: clean(f.message, 300) };
  if (!isOnline) { const l = demo(kind); l.unshift({ ...row, created_at: new Date().toISOString() }); localStorage.setItem("demo_" + kind, JSON.stringify(l.slice(0, 100))); }
  else {
    const r = await fetch(`${URL_}/rest/v1/${kind === "rsvp" ? "rsvps" : "wishes"}`, { method: "POST", headers: { ...H, Prefer: "return=minimal" }, body: JSON.stringify(row) });
    if (!r.ok) throw new Error("Gagal mengirim. Coba lagi nanti.");
  }
  localStorage.setItem("t_" + kind, String(Date.now()));
}
export async function listWishes(offset = 0, limit = 6) {
  if (!isOnline) return demo("wishes").slice(offset, offset + limit);
  const r = await fetch(`${URL_}/rest/v1/wishes?select=name,message,created_at&approved=eq.true&order=created_at.desc&limit=${limit}&offset=${offset}`, { headers: H });
  if (!r.ok) throw new Error("Gagal memuat ucapan.");
  return r.json();
}
