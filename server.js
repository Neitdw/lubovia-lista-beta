// Clubovia — lista beta. Serwer bez zależności (Node >= 18).
// Zapisy beta: data/signups.json (tworzony przy pierwszym zapisie, w .gitignore).
// Widok zgłoszeń: /admin?key=ADMIN_KEY  (zmienna środowiskowa ADMIN_KEY, domyślnie "clubovia-admin" — zmień przed publikacją).
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'clubovia-admin';
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'signups.json');

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json; charset=utf-8' };

function loadSignups() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { return []; }
}
function saveSignups(list) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}
function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 100000) req.destroy(); });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // --- API: zapis na listę beta ---
  if (req.method === 'POST' && url.pathname === '/api/signups') {
    let body;
    try { body = JSON.parse(await readBody(req)); } catch { return sendJson(res, 400, { error: 'Nieprawidłowe dane.' }); }
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const club = String(body.club || '').trim();
    const role = String(body.role || '').trim();
    const players = String(body.players || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return sendJson(res, 400, { error: 'Podaj poprawny adres e-mail.' });
    if (!club) return sendJson(res, 400, { error: 'Podaj nazwę klubu lub akademii.' });
    if (!role) return sendJson(res, 400, { error: 'Wybierz rolę.' });
    if (body.consent !== true) return sendJson(res, 400, { error: 'Zaznacz zgodę na kontakt w sprawie wersji beta.' });

    const list = loadSignups();
    const existing = list.findIndex(s => s.email === email);
    if (existing >= 0) return sendJson(res, 200, { ok: true, duplicate: true, position: existing + 1, total: list.length });
    list.push({ name, email, club, role, players, createdAt: new Date().toISOString() });
    saveSignups(list);
    return sendJson(res, 201, { ok: true, duplicate: false, position: list.length, total: list.length });
  }

  // --- API: licznik zapisów (publiczny, uczciwy — z bazy) ---
  if (req.method === 'GET' && url.pathname === '/api/signups/count') {
    return sendJson(res, 200, { total: loadSignups().length });
  }

  // --- Widok zgłoszeń właściciela ---
  if (req.method === 'GET' && (url.pathname === '/admin' || url.pathname === '/admin.csv')) {
    if (url.searchParams.get('key') !== ADMIN_KEY) { res.writeHead(401, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Brak dostępu. Użyj /admin?key=TWOJ_KLUCZ'); }
    const list = loadSignups();
    if (url.pathname === '/admin.csv') {
      const rows = [['#', 'Imię i nazwisko', 'E-mail', 'Klub/akademia', 'Rola', 'Liczba zawodników', 'Data zapisu']]
        .concat(list.map((s, i) => [i + 1, s.name, s.email, s.club, s.role, s.players, s.createdAt]));
      const csv = '﻿' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
      res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="clubovia-lista-beta.csv"' });
      return res.end(csv);
    }
    const trs = list.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s.name)}</td><td>${esc(s.email)}</td><td>${esc(s.club)}</td><td>${esc(s.role)}</td><td>${esc(s.players)}</td><td>${esc(s.createdAt)}</td></tr>`).join('');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(`<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>Clubovia — zgłoszenia beta</title>
<style>body{font-family:system-ui,sans-serif;background:#F4F4F2;color:#141414;margin:40px}table{border-collapse:collapse;background:#fff}th,td{border:1px solid #E6E6E1;padding:8px 12px;text-align:left}a{color:#141414;font-weight:700}</style></head>
<body><h1>Zgłoszenia na listę beta (${list.length})</h1><p><a href="/admin.csv?key=${encodeURIComponent(ADMIN_KEY)}">Pobierz CSV</a></p>
<table><tr><th>#</th><th>Imię i nazwisko</th><th>E-mail</th><th>Klub/akademia</th><th>Rola</th><th>Zawodnicy</th><th>Data</th></tr>${trs || '<tr><td colspan="7">Brak zgłoszeń.</td></tr>'}</table></body></html>`);
  }

  // --- Pliki statyczne ---
  const rel = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  const file = path.normalize(path.join(PUBLIC, rel));
  if (!file.startsWith(PUBLIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Nie znaleziono.');
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, () => console.log(`Clubovia lista beta: http://localhost:${PORT}`));
