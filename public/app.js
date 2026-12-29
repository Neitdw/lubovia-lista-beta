// Second Coach: przykładowa odpowiedź w trzech wariantach
const PLANS = [
  ['Rywal zostawia wolne miejsce za prawym obrońcą.', 'Szybkie przejście do ataku.', 'Skrzydłowy z drugiego zespołu.', 'Mniej zabezpieczenia po stracie piłki.'],
  ['Rywal broni szeroko i zostawia miejsce między liniami.', 'Gra na małej przestrzeni i podania prostopadłe.', 'Rozgrywający z juniorów.', 'Strata w środku otwiera kontrę.'],
  ['Rywal skupia obronę po stronie piłki.', 'Przerzuty i wejścia z drugiej linii.', 'Boczny obrońca z drugiego zespołu.', 'Mało danych: tylko dwa mecze rywala.']
];
const press = (all, on) => all.forEach(b => b.setAttribute('aria-pressed', b === on));
const plans = [...document.querySelectorAll('[data-plan]')];
function showPlan(b) {
  press(plans, b);
  document.getElementById('routes').dataset.on = b.dataset.plan;
  document.getElementById('plan').innerHTML = ['Dlaczego', 'Trening'].map((k, i) => `<div><dt>${k}</dt><dd>${PLANS[b.dataset.plan][i]}</dd></div>`).join('');
}
plans.forEach(b => b.addEventListener('click', () => showPlan(b)));
showPlan(plans[0]);

// Trening mentalny: temat zmienia zdjęcie, rysunek i krótki opis
const topics = [...document.querySelectorAll('.topics button')], photos = [...document.querySelectorAll('.mental-photos figure')];
topics.forEach((b, i) => b.addEventListener('click', () => {
  topics.forEach((t, k) => {
    t.setAttribute('aria-expanded', k === i);
    document.getElementById(t.getAttribute('aria-controls')).hidden = k !== i;
    photos[k].hidden = k !== i;
  });
}));

// Wartości: zachowanie na boisku i kluby, które podają tę wartość
const VALUES = {
  szacunek: ['Podaję rękę rywalowi i\u00a0nie komentuję decyzji sędziego.', 'Barcelona, Real Madryt, Man United, Arsenal, Juventus, Atalanta'],
  pokora: ['Słucham uwag i\u00a0pomagam słabszym, także gdy jestem najlepszy.', 'Barcelona, Real Madryt, Man United, Arsenal, Atalanta'],
  zespol: ['Wracam do obrony i\u00a0cieszę się z\u00a0gola kolegi.', 'Barcelona, Real Madryt, Juventus, Atalanta'],
  zaangazowanie: ['Pracuję tak samo, gdy trener nie patrzy.', 'Barcelona, Real Madryt, Juventus, Atalanta'],
  wlasna: ['Co wyróżnia Waszą akademię?', '']
};
const values = [...document.querySelectorAll('[data-value]')], valueInfo = document.getElementById('value-info').children;
values.forEach(b => b.addEventListener('click', () => {
  const [say, clubs] = VALUES[b.dataset.value];
  press(values, b);
  valueInfo[0].textContent = say;
  valueInfo[1].textContent = clubs ? `Tę wartość podają: ${clubs}.` : 'Nazwiemy to razem i\u00a0opiszemy, jak wygląda na boisku.';
}));

// Podgląd bez serwera (scripts/podglad.js): zapis i licznik są wyłączone
const PREVIEW = 'podglad' in document.documentElement.dataset;

async function refreshCount() {
  if (PREVIEW) return;
  try {
    const r = await fetch('/api/signups/count');
    const { total } = await r.json();
    document.getElementById('count').textContent = total > 0 ? `Na liście beta: ${total} ${total === 1 ? 'akademia' : 'akademii'}` : 'Lista beta jest otwarta.';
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
  if (PREVIEW) { msg.textContent = 'To podgląd strony. Zapis na listę jest tu wyłączony i nic nie zostało wysłane.'; return; }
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
    msg.focus({ preventScroll: true });
    f.scrollIntoView({ block: 'center' });
    f.reset(); refreshCount();
  } catch { msg.classList.add('error'); msg.textContent = 'Brak połączenia z serwerem. Spróbuj ponownie za chwilę.'; }
  finally { send.disabled = false; }
});
