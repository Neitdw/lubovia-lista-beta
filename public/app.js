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

// Ćwiczenie „Zbuduj nawyk”: moment meczu, reakcja, pętla nawyku i 7 dni. Nic nie zapisuje.
(() => {
const root=document.querySelector('.nawyk'),box=root.querySelector('.nawyk-content'),play=root.querySelector('.nawyk-play'),
moments=['Strata piłki','Błąd','Ławka rezerwowych'],options=[['Oddech i powrót','Krok do piłki'],['Wydech i reset','Szukam podania'],['Wspieram drużynę','Obserwuję grę']];
const LOOP='<circle cx="180" cy="130" r="92"/>'+[60,180,300].map(a=>'<path fill="#141414" d="M173 29L189 38L173 47Z" transform="rotate('+a+' 180 130)"/>').join('')
+[['Sygnał',180,38],['Reakcja',260,176],['Nagroda',100,176]].map(([t,x,y])=>'<rect x="'+(x-43)+'" y="'+(y-16)+'" width="86" height="32" rx="4" fill="#141414" stroke="none"/><text x="'+x+'" y="'+(y+5.5)+'">'+t+'</text>').join('');
function draw(i,done){
const [x,y,a,b]=[[111,177,242,84],[212,149,283,45],[116,239,188,115]][i];
play.innerHTML='<g stroke="#141414" stroke-width="4">'+(done?LOOP:
'<path stroke-dasharray="7 6" d="M'+x+' '+y+' Q130 45 '+a+' '+b+'"/><circle fill="#141414" cx="'+x+'" cy="'+y+'" r="14"/><circle cx="237" cy="207" r="11"/><circle cx="86" cy="68" r="11"/>'+(i===2?'<path d="M75 251H155"/>':''))+'</g><g transform="translate('+(done?'180 130':a+' '+b)+')" stroke="#141414" stroke-width="1.5"><circle r="19" fill="#f4f4f2"/><path fill="#141414" d="M0 -8L8 -2L5 7H-5L-8 -2Z"/><path d="M0 -8V-19 M8 -2L18 -6 M5 7L11 15 M-5 7L-11 15 M-8 -2L-18 -6"/></g>'
}
function show(i=-1,j=-1,focus=true){
const done=j>=0;
draw(Math.max(i,0),done);
box.innerHTML='<h3 tabindex="-1">'+(done?'Twój nawyk':i<0?'Zbuduj nawyk':moments[i])+'</h3>';
function button(t,fn,parent=box){const el=document.createElement('button');el.type='button';el.textContent=t;el.onclick=fn;parent.append(el);return el}
if(!done){
box.insertAdjacentHTML('beforeend','<div class="nawyk-ask">'+(i<0?'Wybierz moment meczu':'Jak reagujesz?')+'</div>');
(i<0?moments:options[i]).forEach((t,k)=>button(t,()=>i<0?show(k):show(i,k)))
}else{
box.insertAdjacentHTML('beforeend','<dl><dt>Sygnał</dt><dd>'+moments[i]+'</dd><dt>Reakcja</dt><dd>'+options[i][j]+'</dd><dt>Nagroda</dt><dd>Odhaczony dzień</dd></dl><div class="nawyk-week" role="group" aria-label="7 dni"></div>');
for(let d=1;d<=7;d++){
const el=button(d,()=>{const on=el.getAttribute('aria-pressed')==='false';el.setAttribute('aria-pressed',String(on));el.textContent=on?'✓':d},box.lastElementChild);
el.setAttribute('aria-label','Dzień '+d);el.setAttribute('aria-pressed','false')
}
button('Zacznij od nowa',()=>show())
}
if(focus)box.firstChild.focus()
}
show(-1,-1,false)
})();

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
