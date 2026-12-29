// Podgląd strony na Netlify, bez zależności (Node >= 18 i systemowy `zip`).
//   npm run podglad                 wgrywa bieżącą wersję z katalogu public/
//   npm run podglad:test            wgrywa wersję próbną pod osobny link, główny adres bez zmian
//   npm run podglad:cofnij          przywraca poprzednią wersję (albo wskazaną: -- ID)
//   npm run podglad:lista           pokazuje ostatnie wersje
//   node scripts/podglad.js buduj KATALOG   tylko przygotowuje pliki, nic nie wysyła
// Klucz: NETLIFY_AUTH_TOKEN albo ścieżka do pliku z kluczem w NETLIFY_AUTH_TOKEN_FILE. Klucza nie zapisujemy w repozytorium.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const SITE = 'clubovia-podglad.netlify.app';
const API = 'https://api.netlify.com/api/v1';
const ROOT = path.join(__dirname, '..');

function build(dir) {
  fs.cpSync(path.join(ROOT, 'public'), dir, { recursive: true, filter: f => path.basename(f) !== '.DS_Store' });
  const file = path.join(dir, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  // Netlify nie uruchamia server.js: data-podglad wyłącza zapis i licznik, a strona mówi o tym wprost
  const out = html.replace(/<html(?=[ >])/, '<html data-podglad').replace('<head>', '<head>\n<meta name="robots" content="noindex, nofollow">');
  if (!out.includes('<html data-podglad') || !out.includes('name="robots"')) throw new Error('Nie udało się oznaczyć strony jako podgląd.');
  fs.writeFileSync(file, out);
  // no-cache: zwykłe odświeżenie strony od razu pokazuje nową wersję
  fs.writeFileSync(path.join(dir, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-cache\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n/assets/fonts/*\n  Cache-Control: public, max-age=604800\n');
}

function token() {
  const file = process.env.NETLIFY_AUTH_TOKEN_FILE;
  const value = process.env.NETLIFY_AUTH_TOKEN || (file && fs.readFileSync(file, 'utf8'));
  if (!value) throw new Error('Brak klucza Netlify. Ustaw NETLIFY_AUTH_TOKEN albo NETLIFY_AUTH_TOKEN_FILE.');
  return value.trim();
}
async function api(method, url, body, type) {
  const r = await fetch(API + url, { method, body, headers: { Authorization: `Bearer ${token()}`, ...(type && { 'Content-Type': type }) }, signal: AbortSignal.timeout(60000) });
  if (!r.ok) throw new Error(`Netlify odpowiedziało ${r.status} (${method} ${url.split('?')[0]}).`);
  return r.json();
}
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
async function versions() {
  const [site, all] = await Promise.all([api('GET', `/sites/${SITE}`), api('GET', `/sites/${SITE}/deploys?per_page=30`)]);
  return { live: site.published_deploy?.id, list: all.filter(d => d.state === 'ready' && d.context === 'production' && (d.id === site.published_deploy?.id || d.published_at)) };
}

async function deploy(draft) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clubovia-podglad-'));
  try {
    const dir = path.join(tmp, 'strona'), zip = path.join(tmp, 'strona.zip');
    build(dir);
    execFileSync('zip', ['-qr', zip, '.'], { cwd: dir });
    const { live } = await versions();
    const title = `${git('rev-parse', '--short', 'HEAD')}${git('status', '--porcelain') ? ' + niezapisane zmiany' : ''} ${git('log', '-1', '--format=%s')}`;
    let d = await api('POST', `/sites/${SITE}/deploys?title=${encodeURIComponent(title)}${draft ? '&draft=true' : ''}`, fs.readFileSync(zip), 'application/zip');
    for (let i = 0; d.state !== 'ready'; i++) {
      if (d.state === 'error' || i >= 60) throw new Error(`Wgrywanie nie powiodło się: ${d.error_message || d.state}. Poprzednia wersja nadal działa.`);
      await new Promise(r => setTimeout(r, 1000));
      d = await api('GET', `/deploys/${d.id}`);
    }
    if (draft) return console.log(`Wersja próbna: ${d.deploy_ssl_url}\nWersja: ${d.id} (${title})\nGłówny adres bez zmian: https://${SITE}`);
    console.log(`Gotowe: https://${SITE}\nWersja: ${d.id} (${title})\nPoprzednia: ${live || 'brak'}. Powrót: npm run podglad:cofnij`);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
async function rollback(id) {
  const { live, list } = await versions();
  const target = id || list[list.findIndex(d => d.id === live) + 1]?.id;
  if (!target || target === live) throw new Error('Nie ma wcześniejszej wersji do przywrócenia.');
  await api('POST', `/sites/${SITE}/deploys/${target}/restore`);
  console.log(`Przywrócono wersję ${target}: https://${SITE}\nPowrót do poprzedniego stanu: npm run podglad:cofnij -- ${live}`);
}
async function show() {
  const { live, list } = await versions();
  list.slice(0, 10).forEach(d => console.log(`${d.id === live ? '*' : ' '} ${d.id}  ${d.created_at}  ${d.title || 'bez opisu'}`));
}

const [cmd = 'wgraj', arg] = process.argv.slice(2);
const run = { wgraj: () => deploy(false), test: () => deploy(true), cofnij: () => rollback(arg), lista: show, buduj: () => { if (!arg) throw new Error('Podaj katalog docelowy.'); build(path.resolve(arg)); } }[cmd];
Promise.resolve().then(() => { if (!run) throw new Error(`Nieznane polecenie: ${cmd}`); return run(); }).catch(e => { console.error(e.message); process.exitCode = 1; });
