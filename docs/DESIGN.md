# Wersja próbna `test/emocje`: mniej tekstu, więcej zdjęć

Gałąź porównawcza. Zatwierdzona wersja jest na `redesign/nowa-szata-graficzna`, a jej opis poniżej, od nagłówka „Clubovia: nowa szata graficzna”.

- **Pomysł:** najpierw emocja, potem system. Stronę prowadzą zdjęcia zawodników, drużyny, trenerki i rodzica. Widoczny tekst skrócony z około 770 do około 430 słów.
- **Przebieg:** start (tunel), problem, trening mentalny, widok dyrektora, trener i rodzic, wartości, Second Coach, pytania, zapis.
- **Trening mentalny:** samoświadomość, samorozwój, nawyki, flow i odroczona gratyfikacja. Każdy temat ma zdjęcie, prosty rysunek i dwa krótkie zdania.
- **Zbuduj nawyk:** klikalny przykład od Prototype Buildera pod treningiem mentalnym: moment meczu, reakcja, pętla nawyku i 7 dni. Nic nie zapisuje.
- **Usunięte względem wersji zatwierdzonej:** pasek z koszulkami, pięć filarów, cztery widoki, boisko z modułami (lista 14 modułów jest w pytaniach), pasek PGS.
- **Zdjęcia:** wygenerowane przez AI, postacie są fikcyjne, bez herbów i znaków marek. Informacja o tym jest w stopce. Docelowo najlepiej zastąpić je zdjęciami z prawdziwej akademii, za zgodą zawodników i rodziców.
- **Do potwierdzenia:** „dywersyfikacja odroczona” z notatki właściciela przyjęta jako „odroczona gratyfikacja”; treść opisów treningu mentalnego.
- **Sprawdzone 2026-12-29 (Chromium):** 1920, 1440, 390 i 320 px, brak poziomego przewijania na 1920, 390 i 320 px, tematy myszą i klawiaturą, wartości, warianty Second Coach, zapis, pusty formularz i duplikat, ograniczony ruch. Niesprawdzone: Safari, Firefox, fizyczne telefony, czytniki ekranu, wpływ na liczbę zapisów.

---

# Clubovia: nowa szata graficzna

## Założenia

- **Cel strony:** pozyskanie kontaktu do trenerów i osób decyzyjnych w akademiach, głównie piłkarskich. Jedyna akcja to zapis na listę beta.
- **Zakres:** wygląd oraz, po uwagach z drugiej rundy, krótsze teksty w sekcjach Problem, Second Coach, Moduły, Pytania i Zapis. API, pola formularza i panel admina bez zmian.
- **Do potwierdzenia:** trzy warianty w sekcji Second Coach to przykład, a podpisy 14 modułów powstały na podstawie tekstów strony.
- **Zachowane z marki:** czerń `#141414`, żółć `#F5C518`, jasne tło `#F4F4F2`, logo S8.
- **Zmienione:** kroje Outfit i Inter zastąpił jeden krój Archivo (licencja OFL, pliki w repozytorium, bez zapytań do Google Fonts).
- **Niepotwierdzone:** brak zdjęć, opinii i liczb klientów, więc strona ich nie udaje.

## Koncepcja

Rozważone kierunki:

1. **Cała strona to jedno boisko** (wybrany): boisko wraca w starcie, filarach, Second Coach i modułach. Mówi językiem trenera i pokazuje, jak osobne sprawy akademii łączą się w jeden układ.
2. **Plakat meczowy i numery z koszulek:** mocny, ale nie tłumaczy produktu. Został z niego pasek z koszulkami.
3. **Fotografia z treningów:** odrzucona, bo brak własnych zdjęć, a na zdjęciach byłyby dzieci.

## Przebieg strony

| Sekcja | Tło | Grafika |
|---|---|---|
| Start | żółte | duży nagłówek, boisko widoczne pod spodem |
| Widok dyrektora | czarne | kamera przechodzi z trybuny do widoku z góry, piłka łączy 4 obszary |
| Liczby | jasne | koszulki na wieszaku: 5, 14, 4, 1 |
| Problem | jasne | brak, trzy problemy po jednym zdaniu |
| Wartości | żółte | lista wartości dużych klubów, kliknięta łączy się z czarnym opisem zachowań; trzy kroki pomocy |
| Pięć filarów | czarne | 11 punktów zmienia ustawienie dla każdego filaru |
| Cztery widoki | jasne | rząd małych zakładek i żółty panel |
| Second Coach, PGS | czarne | klikalny przykład: pytanie trenera i trzy warianty z uzasadnieniem; pasek 7 dni |
| 14 modułów | żółte | klikalne moduły na boisku, krótki opis w panelu obok |
| Pytania | jasne | dwie kolumny zwijanych pytań |
| Zapis | czarne | brak, trzy korzyści i krótki formularz; pola opcjonalne są zwinięte |

## Sekcja Wartości

- **Skąd treść:** z roboczej wersji strony właściciela (sekcja „Pomożemy Wam wybrać wartości klubu”). Opisy zachowań to propozycje Clubovii, a nie cytaty z klubów.
- **Kluby:** sprawdzone 29 grudnia 2026 na oficjalnych stronach podlinkowanych pod sekcją, bez logotypów. Nazwy wartości są uproszczone: np. „spirit of sacrifice” i „effort” to u nas zaangażowanie, a „collaborazione” to praca zespołowa.
- **Poprawka względem oryginału:** Atalanta podaje także szacunek, więc została dopisana.
- **Do potwierdzenia:** użycie nazw klubów na stronie sprzedażowej oraz zakres pomocy (pytania do zarządu, propozycja, przełożenie na zachowania).

## Zasady

- Grafika opiera się na liniach boiska, punktach i piłce. Bez ozdobnych kart, cieni i gradientów.
- Ruch zależy od przewijania i działa tylko, gdy scena jest widoczna. Teksty są widoczne także bez JavaScriptu.
- Przy systemowym ograniczeniu ruchu animacje są wyłączone.
- Na telefonie i tablecie (do 1240 px) moduły są siatką w dwóch kolumnach z opisem pod klikniętym rzędem. Na telefonie (do 860 px) przycisk zapisu trzyma się dołu ekranu.

## Sprawdzone 2026-12-29

W przeglądarce opartej na Chromium: szerokości 1440, 900, 390 i 320 px bez poziomego przewijania, zakładki myszą i strzałkami, błąd formularza, poprawny zapis, duplikat e-maila, wszystkie wartości (myszą i klawiaturą), moduły i warianty Second Coach, ograniczony ruch.

Niesprawdzone: Safari, Firefox, fizyczne telefony, czytniki ekranu, wpływ na liczbę zapisów.
