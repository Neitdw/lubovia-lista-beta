# Clubovia — lista beta

Strona reklamowa aplikacji **Clubovia** (clubovia.club) — systemu budowania tożsamości
i ciągłego rozwoju całej akademii piłkarskiej — z zapisem na listę beta dla wybranych
akademii. Zapisz się jako pierwszy na listę i otrzymaj jako pierwszy dostęp.

Treść oparta na wizji Academy OS v5: 5 filarów (tożsamość i zarządzanie, szkolenie
i mecze, rozwój zawodnika, trenerzy i specjaliści, dane/AI/doskonalenie), widoki
Dyrektor/Trener/Zawodnik/Rodzic, Second Coach, Performance Game System™ i 14 modułów.
Design system właściciela: czerń `#141414`, żółć `#F5C518`, jasne tło `#F4F4F2`,
krój Archivo (lokalnie, w `public/assets/fonts/`), motyw „CODZIENNIE +1%", prawdziwe logo S8 (SVG w `public/assets/`).

## Uruchomienie

Wymagany Node.js >= 18. Bez zależności do instalowania.

```bash
npm start
# albo: node server.js
```

Strona: http://localhost:3000 (port zmienisz zmienną `PORT`).

## Zapisy beta

- Formularz: imię i nazwisko, e-mail, klub/akademia, rola, liczba zawodników, zgoda.
- Zgłoszenia zapisują się po stronie serwera do `data/signups.json`
  (katalog `data/` jest w `.gitignore` — dane zgłoszeń nie trafiają do repozytorium).
- Po zapisie strona pokazuje pozycję na liście; duplikat e-maila nie tworzy drugiego wpisu.
- Licznik zapisów na stronie pochodzi z bazy zgłoszeń.

## Widok zgłoszeń właściciela

```
http://localhost:3000/admin?key=TWOJ_KLUCZ
```

Klucz ustawiasz zmienną środowiskową `ADMIN_KEY` (domyślnie `clubovia-admin` —
**zmień przed publikacją**). Widok pokazuje listę zgłoszeń i eksport CSV
(`/admin.csv?key=TWOJ_KLUCZ`).

## Podgląd na Netlify

Adres: https://clubovia-podglad.netlify.app (ukryty przed wyszukiwarkami). To same pliki
strony, bez `server.js`: zapis na listę jest tam wyłączony i formularz mówi o tym wprost.

```bash
npm run podglad          # wgrywa bieżącą wersję z public/
npm run podglad:test     # wersja próbna pod osobnym linkiem, główny adres bez zmian
npm run podglad:cofnij   # wraca do poprzedniej wersji (albo: -- ID)
npm run podglad:lista    # ostatnie wersje
```

Potrzebny klucz Netlify w `NETLIFY_AUTH_TOKEN` albo ścieżka do pliku z kluczem
w `NETLIFY_AUTH_TOKEN_FILE`. Klucza nie dodawaj do repozytorium.

Po wgraniu sprawdź: strona otwiera się na komputerze i telefonie, przyciski w Wartościach
i Modułach działają, formularz pokazuje komunikat o podglądzie. Jeśli coś nie działa,
od razu `npm run podglad:cofnij`, a poprawki potem.

## Struktura

- `server.js` — serwer HTTP bez frameworka: pliki statyczne, API zapisów, widok admina.
- `public/index.html`, `public/styles.css`, `public/app.js` — strona.
- `public/motion.js` — animacje boiska; `docs/DESIGN.md` — opis koncepcji graficznej.
- `public/assets/` — logo S8 i favicon w SVG.

Uwaga: paczka logo S8 zawiera też warianty PNG/JPG/PDF; w repozytorium są tylko
pliki SVG (tekstowe), wystarczające do strony. Pełna paczka logo zostaje u właściciela.

## Status

Produkt przed premierą. Bez cen i daty premiery na stronie. Repozytorium prywatne —
domeny i znaki towarowe Clubovii nie są jeszcze domknięte.

## Zasady landing page zastosowane 2026-12-28

Źródła: artykuł Shopify „Jak stworzyć landing page?” (shopify.com/pl/blog/jak-stworzyc-landing-page) oraz best practices konwersji (Unbounce/HubSpot w zestawieniach branżowych).

- Jeden cel, jedno CTA: zapis na listę beta. Usunięta nawigacja sekcji (attention ratio 1:1), w nagłówku tylko logo i CTA.
- Hero above the fold: nagłówek-korzyść („Cała akademia w jednym systemie. Rozwój codziennie +1%”), krótki lead językiem korzyści, CTA od razu widoczne, mikro-zaufanie pod przyciskiem (zapis < 1 min, bez zobowiązania, kolejność zgłoszeń).
- Dowód zamiast deklaracji: pasek konkretów 5 filarów / 14 modułów / 4 widoki / 1 profil zawodnika oraz podgląd widoku dyrektora w hero. Bez wymyślonych opinii i liczb klientów — beta jeszcze nie ma użytkowników; prawdziwy dowód społeczny dodać po pierwszych akademiach.
- CTA powtarzane po sekcjach problemu i widoków oraz sticky CTA na mobile; duże przyciski dotykowe, pełna szerokość na telefonie.
- Krótki formularz: wymagane tylko e-mail, klub/akademia i rola; imię i liczba zawodników opcjonalne.
- FAQ zbija obiekcje: dla kogo, co daje zapis, brak zobowiązania, zastąpienie narzędzi, termin i koszt bety, dane/RODO.
- SEO/udostępnianie: title i meta description językiem korzyści, canonical i Open Graph na clubovia.pl; stopka zaktualizowana z clubovia.club na clubovia.pl.

### Plan testów A/B (po uruchomieniu ruchu)
1. Nagłówek hero: korzyść systemowa vs tożsamość („Jedna akademia. Jeden system. Wspólna tożsamość.”).
2. Tekst CTA: „Zapisz się jako pierwszy” vs „Chcę dostęp jako pierwszy”.
3. Formularz: 3 pola wymagane vs sam e-mail w pierwszym kroku.
Mierzyć konwersję zapis/odwiedziny osobno dla ruchu mobilnego i desktop; jedna zmiana naraz.
