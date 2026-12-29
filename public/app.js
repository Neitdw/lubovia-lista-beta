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

// Wartości: kluby, definicja, zawodnik, trener, rodzic
const VALUES = {
  szacunek: ['Barcelona, Real Madryt, Man United, Arsenal, Juventus, Atalanta', 'Każdego traktujemy godnie: kolegę, rywala, sędziego i pracownika klubu.', 'Podaje rękę rywalowi i nie komentuje decyzji sędziego.', 'Zwraca się do dzieci po imieniu i nie krzyczy na nie.', 'Kibicuje bez obrażania rywali i sędziego.'],
  pokora: ['Barcelona, Real Madryt, Man United, Arsenal, Atalanta', 'Znamy swoją wartość i wciąż się uczymy.', 'Słucha uwag i pomaga słabszym, także gdy jest najlepszy.', 'Pyta innych trenerów o opinię i przyznaje, czego nie wie.', 'Nie porównuje dziecka z kolegami.'],
  zespol: ['Barcelona, Real Madryt, Juventus, Atalanta', 'Wynik drużyny jest ważniejszy niż własny popis.', 'Wraca do obrony i cieszy się z gola kolegi.', 'Nagradza asystę i pracę bez piłki.', 'Chwali całą drużynę, nie tylko swoje dziecko.'],
  zaangazowanie: ['Barcelona, Real Madryt, Juventus, Atalanta', 'Dajemy z siebie tyle, ile dziś możemy.', 'Pracuje tak samo, gdy trener nie patrzy.', 'Jest skupiony na grupie, bez telefonu w ręku.', 'Pomaga przy turniejach i wydarzeniach klubu.'],
  wlasna: ['To, co wyróżnia Waszą akademię', 'Dodajecie własną, jeśli nie ma jej na liście.', 'Zapisujecie, po czym poznacie ją na boisku.', 'Zapisujecie, co robi trener, żeby dać przykład.', 'Zapisujecie, jak pomaga rodzic.']
};
const values = $$('[data-value]'), valueInfo = document.getElementById('value-info');
values.forEach(b => b.addEventListener('click', () => {
  const [clubs, about, ...who] = VALUES[b.dataset.value].map(tidy);
  press(values, b);
  valueInfo.querySelector('h3').textContent = about;
  valueInfo.querySelector('p').textContent = clubs;
  valueInfo.querySelectorAll('dd').forEach((d, k) => { d.textContent = who[k]; });
}));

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
