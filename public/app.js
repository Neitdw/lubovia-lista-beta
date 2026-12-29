const VIEWS = {
  dyrektor: ['Dyrektor widzi całą akademię', 'Status akademii, finanse i realizacja strategii w jednym miejscu — bez zbierania raportów z pięciu arkuszy.', ['KPI akademii i alerty: zaległości, braki w dokumentach, obciążenia', 'Pełne finanse: składki, obozy, turnieje, sprzęt i koszty', 'Profil zawodnika 360° z każdego alertu', 'Eksport zaległości i raporty zarządu']],
  trener: ['Trener prowadzi drużynę, nie papiery', 'Obecność jednym dotknięciem, plan jednostki i mikrocyklu, obserwacje i zadania zawodników w jednej historii.', ['Obecność, RPE i zadanie dnia', 'Plan treningu pod kolejnego rywala', 'Samoocena zawodnika zestawiona z oceną trenera', 'Potrzeba zawodnika przekazana do specjalisty']],
  zawodnik: ['Zawodnik buduje swój system', 'Cele, nawyki i zadania domowe w 7-dniowych sprintach PGS. Widzi własny postęp, nie tylko wynik meczu.', ['Zadanie dnia do odhaczenia i seria dni', 'Sprint 7 dni: cel, mikro-zachowanie, retrospektywa', 'Dziennik treningu, meczu i regeneracji', 'Wykres testów i historia postępów']],
  rodzic: ['Rodzic ma porządek i spokój', 'Płatności, kalendarz i raport rozwoju dziecka w jednym portalu — bez pytań na grupie komunikatora.', ['Składki i opłaty z płatnością BLIK', 'Kalendarz treningów i meczów', 'Raport rozwoju dziecka', 'Dokumenty i zgody w jednym miejscu']]
};
const panel = document.getElementById('view-panel');
const tabs = [...document.querySelectorAll('.tab')];
function showView(key) {
  const [title, lead, items] = VIEWS[key];
  panel.innerHTML = `<h3>${title}</h3><p>${lead}</p><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
  panel.setAttribute('aria-labelledby', `tab-${key}`);
  tabs.forEach(t => {
    const on = t.dataset.view === key;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => showView(t.dataset.view));
  t.addEventListener('keydown', e => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length];
    showView(next.dataset.view); next.focus();
  });
});
showView('dyrektor');

async function refreshCount() {
  try {
    const r = await fetch('/api/signups/count');
    const { total } = await r.json();
    document.getElementById('count').textContent = total > 0 ? `Na liście beta: ${total} ${total === 1 ? 'akademia' : 'akademii'}` : 'Lista beta jest otwarta — bądź pierwszy.';
  } catch { /* licznik jest dodatkiem, strona działa bez niego */ }
}
refreshCount();

document.getElementById('signup-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, msg = document.getElementById('form-msg'), send = f.querySelector('button');
  const payload = {
    name: f.name.value, email: f.email.value, club: f.club.value,
    role: f.role.value, players: f.players.value, consent: f.consent.checked
  };
  msg.classList.remove('error');
  send.disabled = true;
  msg.textContent = 'Zapisuję…';
  try {
    const r = await fetch('/api/signups', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await r.json();
    if (!r.ok) { msg.classList.add('error'); msg.textContent = data.error || 'Nie udało się zapisać. Spróbuj ponownie.'; return; }
    msg.textContent = data.duplicate
      ? `Ten e-mail jest już na liście beta. Twoja pozycja: #${data.position}.`
      : `Zapisany. Witaj na liście beta — Twoja pozycja: #${data.position}. Odezwiemy się z zaproszeniem jako do jednego z pierwszych.`;
    f.classList.add('done');
    document.dispatchEvent(new Event('clubovia:goal'));
    msg.focus({ preventScroll: true });
    document.getElementById('goal').scrollIntoView({ block: 'center' });
    f.reset(); refreshCount();
  } catch { msg.classList.add('error'); msg.textContent = 'Brak połączenia z serwerem. Spróbuj ponownie za chwilę.'; }
  finally { send.disabled = false; }
});
