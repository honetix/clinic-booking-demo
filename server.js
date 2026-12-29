'use strict';
// Toranj Clinic booking demo — zero-dependency Node server (node:sqlite + http).
process.removeAllListeners('warning');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');
const L = require('./lib');
const S = require('./seed');

const PORT = +process.env.PORT || 5720;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const PUBLIC = path.join(__dirname, 'public');
const ADMIN_USER = 'reception', ADMIN_PASS = 'toranj-demo';
const STEP = 30, LEAD_MIN = 60, HORIZON_DAYS = 60;
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(path.join(DATA_DIR, 'booking.db'));
db.exec('PRAGMA journal_mode=WAL;');

const err = (status, msg, extra) => Object.assign(new Error(msg), { status }, extra || {});
const svcById = (id) => S.services.find(s => s.id === id);
const staffById = (id) => S.staff.find(s => s.id === id);

function schema() {
  db.exec(`DROP TABLE IF EXISTS bookings; DROP TABLE IF EXISTS hours; DROP TABLE IF EXISTS holidays; DROP TABLE IF EXISTS sessions;
  CREATE TABLE hours(staff TEXT, wd INTEGER, s INTEGER, e INTEGER, bs INTEGER, be INTEGER, open INTEGER, PRIMARY KEY(staff, wd));
  CREATE TABLE holidays(date TEXT PRIMARY KEY, fa TEXT, en TEXT);
  CREATE TABLE bookings(code TEXT PRIMARY KEY, service TEXT, staff TEXT, date TEXT, start INTEGER, end INTEGER, name TEXT, phone TEXT, note TEXT,
    status TEXT, created TEXT, lang TEXT, history TEXT, source TEXT);
  CREATE INDEX bk_day ON bookings(date, staff);
  CREATE TABLE sessions(token TEXT PRIMARY KEY, created INTEGER);`);
}

function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const weekday = (iso) => new Date(iso + 'T00:00:00Z').getUTCDay();
const nowMin = () => { const n = L.tehranNow(); return n.getUTCHours() * 60 + n.getUTCMinutes(); };

function newCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c;
  do { c = 'TR-' + Array.from({ length: 5 }, () => A[Math.floor(Math.random() * A.length)]).join(''); } while (db.prepare('SELECT 1 FROM bookings WHERE code=?').get(c));
  return c;
}

function seed() {
  schema();
  const insH = db.prepare('INSERT INTO hours VALUES(?,?,?,?,?,?,?)');
  for (const st of S.staff) for (let wd = 0; wd < 7; wd++) {
    const h = S.defaultHours[st.id][wd];
    insH.run(st.id, wd, h ? h.s : 9 * 60, h ? h.e : 17 * 60, h ? h.bs : 0, h ? h.be : 0, h ? 1 : 0);
  }
  const today = L.tehranToday();
  let hol = L.addDays(today, 9); if (weekday(hol) === 5) hol = L.addDays(hol, 1);
  db.prepare('INSERT INTO holidays VALUES(?,?,?)').run(hol, 'روز آموزش کارکنان', 'Staff training day');
  const r = rnd(1405);
  const ins = db.prepare('INSERT INTO bookings VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
  const nm = nowMin();
  for (let d = -14; d <= 14; d++) {
    const date = L.addDays(today, d);
    if (date === hol) continue;
    for (const st of S.staff) {
      const h = hoursOf(st.id, weekday(date)); if (!h.open) continue;
      for (let t = h.s; t < h.e; t += STEP) {
        if (r() > (d < 0 ? 0.45 : d < 4 ? 0.3 : 0.2)) continue;
        const sv = svcById(st.svc[Math.floor(r() * st.svc.length)]);
        if (!free(st.id, date, t, sv.dur, h)) continue;
        const past = d < 0 || (d === 0 && t + sv.dur <= nm);
        let status = past ? (r() > 0.1 ? 'completed' : r() > 0.5 ? 'no_show' : 'cancelled') : (r() > 0.94 ? 'cancelled' : 'confirmed');
        const fn = S.firstNames[Math.floor(r() * S.firstNames.length)], ln = S.lastNames[Math.floor(r() * S.lastNames.length)];
        const lang = r() > 0.25 ? 'fa' : 'en';
        const created = new Date(Date.parse(date + 'T08:00:00Z') - (1 + Math.floor(r() * 10)) * 86400000).toISOString();
        const hist = [{ s: 'confirmed', t: created }]; if (status !== 'confirmed') hist.push({ s: status, t: new Date(Date.parse(date + 'T12:00:00Z')).toISOString() });
        ins.run(newCode(), sv.id, st.id, date, t, t + sv.dur, lang === 'fa' ? `${fn[0]} ${ln[0]}` : `${fn[1]} ${ln[1]}`, '0912' + String(1000000 + Math.floor(r() * 8999999)), '',
          status, created, lang, JSON.stringify(hist), r() > 0.3 ? 'online' : 'phone');
      }
    }
  }
  console.log('seeded demo data', new Date().toISOString());
}

function hoursOf(staff, wd) { return db.prepare('SELECT * FROM hours WHERE staff=? AND wd=?').get(staff, wd) || { open: 0 }; }
function free(staff, date, start, dur, h, ignoreCode) {
  const end = start + dur;
  if (start < h.s || end > h.e) return false;
  if (h.be > h.bs && start < h.be && end > h.bs) return false;
  const clash = db.prepare("SELECT 1 FROM bookings WHERE staff=? AND date=? AND status='confirmed' AND start<? AND end>? AND code<>?").get(staff, date, end, start, ignoreCode || '');
  return !clash;
}

function slotsFor(serviceId, staffId, date, ignoreCode) {
  const sv = svcById(serviceId); if (!sv) throw err(400, 'bad_service');
  const today = L.tehranToday();
  if (date < today || date > L.addDays(today, HORIZON_DAYS)) return [];
  if (db.prepare('SELECT 1 FROM holidays WHERE date=?').get(date)) return [];
  const people = S.staff.filter(s => s.svc.includes(sv.id) && (staffId === 'any' || !staffId || s.id === staffId));
  const wd = weekday(date), out = new Map();
  const minStart = date === today ? nowMin() + LEAD_MIN : -1;
  for (const p of people) {
    const h = hoursOf(p.id, wd); if (!h.open) continue;
    for (let t = h.s; t + sv.dur <= h.e; t += STEP) {
      if (t < minStart) continue;
      if (free(p.id, date, t, sv.dur, h, ignoreCode)) { if (!out.has(t)) out.set(t, []); out.get(t).push(p.id); }
    }
  }
  return [...out.entries()].sort((a, b) => a[0] - b[0]).map(([start, staff]) => ({ start, staff }));
}

function bookingView(b, admin) {
  if (!b) return null;
  const o = { ...b, history: JSON.parse(b.history || '[]') };
  if (!admin) o.phone = b.phone.slice(0, 4) + '•••' + b.phone.slice(-4);
  return o;
}
function findBooking(code, phone) {
  const c = L.normDigits(code || '').trim().toUpperCase().replace(/^(TR)?-?/, 'TR-');
  const b = db.prepare('SELECT * FROM bookings WHERE code=?').get(c);
  const p = L.normDigits(phone || '').replace(/\D/g, '');
  if (!b || p.length < 4 || b.phone.slice(-4) !== p.slice(-4)) throw err(404, 'not_found');
  return b;
}
function pickStaff(service, date, start, prefer) {
  const slot = slotsFor(service, prefer || 'any', date).find(s => s.start === start);
  if (!slot) return null;
  if (prefer && prefer !== 'any') return slot.staff.includes(prefer) ? prefer : null;
  // least busy specialist that day
  return slot.staff.map(id => [id, db.prepare("SELECT COUNT(*) n FROM bookings WHERE staff=? AND date=? AND status='confirmed'").get(id, date).n]).sort((a, b) => a[1] - b[1])[0][0];
}

const bookLimiter = L.limiter(30, 3600000), apiLimiter = L.limiter(600, 60000), loginLimiter = L.limiter(30, 600000);
const routes = [];
const route = (m, re, fn, admin) => routes.push({ m, re, fn, admin });
const isAdmin = (req) => { const t = String(req.headers.authorization || '').replace(/^Bearer\s+/, ''); return t && db.prepare('SELECT 1 FROM sessions WHERE token=?').get(t); };

route('GET', /^\/api\/meta$/, () => ({
  services: S.services, cats: S.cats, staff: S.staff, clinic: S.clinic, today: L.tehranToday(), nowMin: nowMin(), horizon: HORIZON_DAYS,
  holidays: db.prepare('SELECT * FROM holidays ORDER BY date').all(), adminHint: { user: ADMIN_USER, pass: ADMIN_PASS },
  hours: db.prepare('SELECT * FROM hours').all(),
}));

route('GET', /^\/api\/availability$/, (req, q) => {
  const sv = q.get('service'), staff = q.get('staff') || 'any', ignore = q.get('ignore') || '';
  const from = q.get('from'), to = q.get('to');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(from || '') || !/^\d{4}-\d{2}-\d{2}$/.test(to || '')) throw err(400, 'bad_range');
  const out = {}; let d = from, n = 0;
  while (d <= to && n++ < 45) { out[d] = slotsFor(sv, staff, d, ignore).length; d = L.addDays(d, 1); }
  return { days: out };
});

route('GET', /^\/api\/slots$/, (req, q) => ({ slots: slotsFor(q.get('service'), q.get('staff') || 'any', q.get('date'), q.get('ignore') || '') }));

function validatePerson(b) {
  const name = L.str(b.name, 80), phone = L.normDigits(b.phone).replace(/\D/g, ''), note = L.str(b.note, 300);
  const f = {};
  if (name.length < 2) f.name = 1;
  if (!/^09\d{9}$/.test(phone)) f.phone = 1;
  if (Object.keys(f).length) throw err(422, 'validation', { fields: f });
  return { name, phone, note };
}

route('POST', /^\/api\/bookings$/, async (req) => {
  if (!bookLimiter(L.clientIp(req))) throw err(429, 'rate_limited');
  const b = await L.readBody(req);
  const sv = svcById(b.service); if (!sv) throw err(400, 'bad_service');
  const person = validatePerson(b);
  const date = String(b.date || ''), start = parseInt(b.start);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(start)) throw err(400, 'bad_slot');
  const staff = pickStaff(sv.id, date, start, b.staff);
  if (!staff) throw err(409, 'slot_taken');
  const code = newCode(), created = new Date().toISOString();
  db.prepare('INSERT INTO bookings VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(code, sv.id, staff, date, start, start + sv.dur, person.name, person.phone, person.note,
    'confirmed', created, b.lang === 'en' ? 'en' : 'fa', JSON.stringify([{ s: 'confirmed', t: created }]), 'online');
  return bookingView(db.prepare('SELECT * FROM bookings WHERE code=?').get(code));
});

route('GET', /^\/api\/bookings\/(TR-[A-Z0-9]+)$/, (req, q, m) => bookingView(findBooking(m[1], q.get('phone'))));

route('POST', /^\/api\/bookings\/(TR-[A-Z0-9]+)\/cancel$/, async (req, q, m) => {
  const body = await L.readBody(req); const bk = findBooking(m[1], body.phone);
  if (bk.status !== 'confirmed') throw err(409, 'not_active');
  const h = JSON.parse(bk.history); h.push({ s: 'cancelled', t: new Date().toISOString(), by: 'customer' });
  db.prepare("UPDATE bookings SET status='cancelled', history=? WHERE code=?").run(JSON.stringify(h), bk.code);
  return bookingView(db.prepare('SELECT * FROM bookings WHERE code=?').get(bk.code));
});

route('POST', /^\/api\/bookings\/(TR-[A-Z0-9]+)\/reschedule$/, async (req, q, m) => {
  const body = await L.readBody(req); const bk = findBooking(m[1], body.phone);
  if (bk.status !== 'confirmed') throw err(409, 'not_active');
  const date = String(body.date || ''), start = parseInt(body.start);
  const sv = svcById(bk.service);
  const slot = slotsFor(sv.id, body.staff || 'any', date, bk.code).find(s => s.start === start);
  if (!slot) throw err(409, 'slot_taken');
  const staff = body.staff && body.staff !== 'any' ? body.staff : (slot.staff.includes(bk.staff) ? bk.staff : slot.staff[0]);
  const h = JSON.parse(bk.history); h.push({ s: 'rescheduled', t: new Date().toISOString(), from: `${bk.date} ${bk.start}` });
  db.prepare('UPDATE bookings SET date=?, start=?, end=?, staff=?, history=? WHERE code=?').run(date, start, start + sv.dur, staff, JSON.stringify(h), bk.code);
  return bookingView(db.prepare('SELECT * FROM bookings WHERE code=?').get(bk.code));
});

// ---- admin ----
route('POST', /^\/api\/admin\/login$/, async (req) => {
  if (!loginLimiter(L.clientIp(req))) throw err(429, 'rate_limited');
  const b = await L.readBody(req);
  if (b.user !== ADMIN_USER || b.pass !== ADMIN_PASS) throw err(401, 'bad_credentials');
  const t = L.token(); db.prepare('INSERT INTO sessions VALUES(?,?)').run(t, Date.now()); return { token: t };
});
route('POST', /^\/api\/admin\/logout$/, (req) => { db.prepare('DELETE FROM sessions WHERE token=?').run(String(req.headers.authorization || '').replace(/^Bearer\s+/, '')); return { ok: true }; }, true);

route('GET', /^\/api\/admin\/bookings$/, (req, q) => {
  const w = [], a = [];
  if (q.get('date')) { w.push('date=?'); a.push(q.get('date')); }
  if (q.get('from')) { w.push('date>=?'); a.push(q.get('from')); }
  if (q.get('to')) { w.push('date<=?'); a.push(q.get('to')); }
  if (q.get('status')) { w.push('status=?'); a.push(q.get('status')); }
  if (q.get('staff')) { w.push('staff=?'); a.push(q.get('staff')); }
  const term = L.normDigits(q.get('q') || '').trim().toUpperCase();
  if (term) { w.push('(upper(code) LIKE ? OR upper(name) LIKE ? OR phone LIKE ?)'); a.push(`%${term}%`, `%${term}%`, `%${term}%`); }
  const order = q.get('order') === 'asc' ? 'date ASC, start ASC' : 'date DESC, start DESC';
  const rows = db.prepare(`SELECT * FROM bookings ${w.length ? 'WHERE ' + w.join(' AND ') : ''} ORDER BY ${order} LIMIT 400`).all(...a);
  return { items: rows.map(r => bookingView(r, true)) };
}, true);

route('POST', /^\/api\/admin\/bookings\/(TR-[A-Z0-9]+)\/status$/, async (req, q, m) => {
  const b = await L.readBody(req);
  if (!['confirmed', 'completed', 'no_show', 'cancelled'].includes(b.status)) throw err(400, 'bad_status');
  const bk = db.prepare('SELECT * FROM bookings WHERE code=?').get(m[1]); if (!bk) throw err(404, 'not_found');
  if (b.status === 'confirmed' && bk.status !== 'confirmed' && !free(bk.staff, bk.date, bk.start, bk.end - bk.start, hoursOf(bk.staff, weekday(bk.date)), bk.code)) throw err(409, 'slot_taken');
  const h = JSON.parse(bk.history); h.push({ s: b.status, t: new Date().toISOString(), by: 'admin' });
  db.prepare('UPDATE bookings SET status=?, history=? WHERE code=?').run(b.status, JSON.stringify(h), bk.code);
  return bookingView(db.prepare('SELECT * FROM bookings WHERE code=?').get(bk.code), true);
}, true);

route('GET', /^\/api\/admin\/hours$/, () => ({ items: db.prepare('SELECT * FROM hours ORDER BY staff, wd').all() }), true);
route('PUT', /^\/api\/admin\/hours$/, async (req) => {
  const b = await L.readBody(req);
  if (!Array.isArray(b.items)) throw err(400, 'bad_body');
  const up = db.prepare('UPDATE hours SET s=?, e=?, bs=?, be=?, open=? WHERE staff=? AND wd=?');
  for (const h of b.items.slice(0, 70)) {
    if (!staffById(h.staff) || !(h.wd >= 0 && h.wd <= 6)) continue;
    const s = Math.max(0, Math.min(1440, +h.s | 0)), e = Math.max(0, Math.min(1440, +h.e | 0));
    let bs = Math.max(0, Math.min(1440, +h.bs | 0)), be = Math.max(0, Math.min(1440, +h.be | 0));
    if (e <= s && h.open) throw err(422, 'bad_hours', { fields: { [`${h.staff}-${h.wd}`]: 1 } });
    if (be <= bs) { bs = 0; be = 0; }
    up.run(s, e, bs, be, h.open ? 1 : 0, h.staff, h.wd);
  }
  return { items: db.prepare('SELECT * FROM hours ORDER BY staff, wd').all() };
}, true);

route('GET', /^\/api\/admin\/holidays$/, () => ({ items: db.prepare('SELECT * FROM holidays ORDER BY date').all() }), true);
route('POST', /^\/api\/admin\/holidays$/, async (req) => {
  const b = await L.readBody(req);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || '')) throw err(422, 'bad_date', { fields: { date: 1 } });
  const fa = L.str(b.fa, 60) || 'تعطیل', en = L.str(b.en, 60) || 'Closed';
  if (db.prepare('SELECT COUNT(*) n FROM holidays').get().n > 60) throw err(429, 'limit');
  db.prepare('INSERT OR REPLACE INTO holidays VALUES(?,?,?)').run(b.date, fa, en);
  const affected = db.prepare("SELECT COUNT(*) n FROM bookings WHERE date=? AND status='confirmed'").get(b.date).n;
  return { items: db.prepare('SELECT * FROM holidays ORDER BY date').all(), affected };
}, true);
route('DELETE', /^\/api\/admin\/holidays\/(\d{4}-\d{2}-\d{2})$/, (req, q, m) => { db.prepare('DELETE FROM holidays WHERE date=?').run(m[1]); return { items: db.prepare('SELECT * FROM holidays ORDER BY date').all() }; }, true);

route('GET', /^\/api\/admin\/stats$/, () => {
  const today = L.tehranToday();
  const days = []; for (let i = -7; i <= 6; i++) days.push(L.addDays(today, i));
  const series = days.map(d => ({ d, n: db.prepare("SELECT COUNT(*) n FROM bookings WHERE date=? AND status IN ('confirmed','completed')").get(d).n }));
  const wk = [L.addDays(today, -6), today];
  const cnt = (where, ...a) => db.prepare(`SELECT COUNT(*) n FROM bookings WHERE ${where}`).get(...a).n;
  const todayList = db.prepare("SELECT * FROM bookings WHERE date=? AND status<>'cancelled' ORDER BY start").all(today).map(b => bookingView(b, true));
  const upcoming = cnt("date>? AND status='confirmed'", today);
  const done = cnt("date BETWEEN ? AND ? AND status='completed'", ...wk), noshow = cnt("date BETWEEN ? AND ? AND status='no_show'", ...wk), canc = cnt("date BETWEEN ? AND ? AND status='cancelled'", ...wk);
  const revenue = db.prepare("SELECT service, COUNT(*) n FROM bookings WHERE date BETWEEN ? AND ? AND status='completed' GROUP BY service").all(...wk)
    .reduce((a, r) => { const s = svcById(r.service); a.t += s.t * r.n; a.u += s.u * r.n; return a; }, { t: 0, u: 0 });
  const bySvc = db.prepare("SELECT service, COUNT(*) n FROM bookings WHERE date BETWEEN ? AND ? AND status IN ('confirmed','completed') GROUP BY service ORDER BY n DESC").all(L.addDays(today, -13), L.addDays(today, 14));
  // utilisation today: booked minutes / open minutes
  let open = 0, booked = 0; const wd = weekday(today);
  if (!db.prepare('SELECT 1 FROM holidays WHERE date=?').get(today)) for (const st of S.staff) { const h = hoursOf(st.id, wd); if (h.open) open += (h.e - h.s) - Math.max(0, h.be - h.bs); }
  for (const b of todayList) if (b.status !== 'cancelled') booked += b.end - b.start;
  return { series, today: todayList, upcoming, done, noshow, canc, revenue, bySvc, util: open ? Math.round(booked / open * 100) : 0,
    cancelRate: done + noshow + canc ? Math.round(canc / (done + noshow + canc) * 100) : 0 };
}, true);

route('POST', /^\/api\/admin\/reset$/, () => { seed(); return { ok: true }; }, true);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (!url.pathname.startsWith('/api/')) return L.serveStatic(PUBLIC, req, res);
  if (!apiLimiter(L.clientIp(req))) return L.send(res, 429, { error: 'rate_limited' });
  for (const r of routes) {
    const m = r.m === req.method && url.pathname.match(r.re);
    if (!m) continue;
    if (r.admin && !isAdmin(req)) return L.send(res, 401, { error: 'unauthorized' });
    try { return L.send(res, 200, await r.fn(req, url.searchParams, m)); }
    catch (e) { if (!e.status) console.error(e); return L.send(res, e.status || 500, { error: e.message, fields: e.fields }); }
  }
  L.send(res, 404, { error: 'not_found' });
});

const hasData = (() => { try { return db.prepare('SELECT COUNT(*) n FROM hours').get().n > 0; } catch { return false; } })();
if (!hasData || process.env.RESEED === '1') seed();
L.dailyAt(4, 0, seed);
setInterval(() => db.prepare('DELETE FROM sessions WHERE created<?').run(Date.now() - 12 * 3600000), 3600000).unref();
server.listen(PORT, '127.0.0.1', () => console.log('Toranj demo on', PORT));
