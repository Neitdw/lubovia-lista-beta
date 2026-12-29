// Clubovia: przełączniki w scenach i zapis na listę beta. Bez zależności.
const $$ = s => [...document.querySelectorAll(s)];
const press = (all, on) => all.forEach(b => b.setAttribute('aria-pressed', b === on));
// krótkie słowa nie zostają na końcu wiersza
const tidy = t => t.replace(/(^| )([aiowzu]) /gi, '$1$2\u00a0');

// Trening mentalny: temat zmienia zdjęcie, zdanie i ekran
const topics = $$('.mental .tabs button'), photos = $$('.mental-bg img');
topics.forEach((b, i) => b.addEventListener('click', () => {
  press(topics, b);
  topics.forEach((t, k) => {
    document.getElementById(t.getAttribute('aria-controls')).hidden = k !== i;
    photos[k].hidden = k !== i;
  });
}));

// Second Coach: przykładowa odpowiedź w trzech wariantach
const PLANS = [
  ['Rywal zostawia wolne miejsce za prawym obrońcą.', 'Szybkie przejście do ataku.', 'Kacper podaje do skrzydłowego z drugiego zespołu.', 'Mniej zabezpieczenia po stracie piłki.'],
  ['Rywal broni szeroko i zostawia miejsce między liniami.', 'Gra na małej przestrzeni i podania prostopadłe.', 'Kacper z U17 na rozegraniu.', 'Strata w środku otwiera kontrę.'],
  ['Rywal skupia obronę po stronie piłki.', 'Przerzuty i wejścia z drugiej linii.', 'Kacper przerzuca piłkę do bocznego obrońcy.', 'Mało danych: tylko dwa mecze rywala.']
];
const plans = $$('[data-plan]');
plans.forEach(b => b.addEventListener('click', () => {
  press(plans, b);
  document.getElementById('routes').dataset.on = b.dataset.plan;
  $$('#plan dd').forEach((d, i) => { d.textContent = tidy(PLANS[b.dataset.plan][i]); });
}));

// Ruch startuje, gdy element pojawi się na ekranie. Bez zgody na ruch wszystko stoi.
const still = matchMedia('(prefers-reduced-motion:reduce)');
const onView = (el, run) => new IntersectionObserver((seen, io) => {
  if (seen[0].isIntersecting) { io.disconnect(); run(); }
}, { threshold: .5 }).observe(el);

// Przepływ wartości: zarząd, trener, trening, zawodnik, przegląd
const FLOWS = {
  odwaga: ['Gramy odważnie, także po błędzie.', 'Chwali próbę, nie tylko gola.', 'Gra 4 na 4. Po stracie od razu kolejna akcja.', 'W sobotę prosił o piłkę 9 razy.', 'Z trenerem ustala kolejny krok.'],
  szacunek: ['Każdego traktujemy godnie.', 'Mówi po imieniu i nie krzyczy.', 'Zawodnicy sami sędziują gierkę.', 'Po porażce podał rękę rywalom.', 'Drużyna ocenia, czy było to widać.'],
  zespol: ['Drużyna jest ważniejsza niż popis.', 'Nagradza asystę i grę bez piłki.', 'Gol liczy się po pięciu podaniach.', 'Wrócił do obrony 11 razy.', 'Sztab wybiera, co ćwiczyć dalej.']
};
const flows = $$('[data-flow]'), flow = document.getElementById('flow');
const runFlow = () => {
  if (still.matches) return;
  [...flow.children].forEach((li, i) => {
    li.getAnimations({ subtree: true }).forEach(a => a.cancel());
    const t = { duration: 450, delay: i * 420, easing: 'ease-out', fill: 'backwards' };
    li.animate([{ opacity: .15 }, { opacity: 1 }], t);
    li.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { ...t, pseudoElement: '::before' });
  });
};
flows.forEach(b => b.addEventListener('click', () => {
  press(flows, b);
  flow.querySelectorAll('b').forEach((el, i) => { el.textContent = tidy(FLOWS[b.dataset.flow][i]); });
  runFlow();
}));
onView(flow, runFlow);

// Sprint: trwa 4,28 s, czyli tyle co najlepszy wynik. Wolniejsze biegi kończą przed metą
const track = document.getElementById('track');
const race = () => track.querySelectorAll('i').forEach(i => {
  i.getAnimations().forEach(a => a.cancel());
  i.animate([{ width: '14px' }, {}], { duration: 4280, easing: 'cubic-bezier(.35,.1,.75,.8)' });
});
document.getElementById('again').addEventListener('click', race);
onView(track, () => { if (!still.matches) race(); });

// Podgląd bez serwera (scripts/podglad.js): zapis i licznik są wyłączone
const PREVIEW = 'podglad' in document.documentElement.dataset;

async function refreshCount() {
  if (PREVIEW) return;
  try {
    const r = await fetch('/api/signups/count');
    const { total } = await r.json();
    document.getElementById('count').textContent = total > 0 ? `Liczba zgłoszeń na liście: ${total}` : '';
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
      : `Gotowe. Jesteś na liście beta, pozycja #${data.position}. Zaproszenie wyślemy na podany e-mail.`;
    f.classList.add('done');
    msg.focus({ preventScroll: true });
    f.scrollIntoView({ block: 'center' });
    f.reset(); refreshCount();
  } catch { msg.classList.add('error'); msg.textContent = 'Brak połączenia z serwerem. Spróbuj ponownie za chwilę.'; }
  finally { send.disabled = false; }
});
