# Clubovia: nowa szata graficzna

## Założenia

- **Cel strony:** pozyskanie kontaktu do trenerów i osób decyzyjnych w akademiach, głównie piłkarskich. Jedyna akcja to zapis na listę beta.
- **Zakres:** tylko wygląd. Teksty, formularz, API i panel admina bez zmian.
- **Zachowane z marki:** czerń `#141414`, żółć `#F5C518`, jasne tło `#F4F4F2`, logo S8.
- **Zmienione:** kroje Outfit i Inter zastąpił jeden krój Archivo (licencja OFL, pliki w repozytorium, bez zapytań do Google Fonts).
- **Niepotwierdzone:** brak zdjęć, opinii i liczb klientów, więc strona ich nie udaje.

## Koncepcja

Rozważone kierunki:

1. **Cała strona to jedno boisko** (wybrany): początek meczu na górze, bramka przy formularzu. Mówi językiem trenera i pokazuje, jak osobne sprawy akademii łączą się w jeden układ.
2. **Plakat meczowy i numery z koszulek:** mocny, ale nie tłumaczy produktu. Został z niego pasek z koszulkami.
3. **Fotografia z treningów:** odrzucona, bo brak własnych zdjęć, a na zdjęciach byłyby dzieci.

## Przebieg strony

| Sekcja | Tło | Grafika |
|---|---|---|
| Start | żółte | duży nagłówek, boisko widoczne pod spodem |
| Widok dyrektora | czarne | kamera przechodzi z trybuny do widoku z góry, piłka łączy 4 obszary |
| Liczby | jasne | koszulki na wieszaku: 5, 14, 4, 1 |
| Problem | jasne | ustawienie drużyny rozjeżdża się przy przewijaniu |
| Pięć filarów | czarne | 11 punktów zmienia ustawienie dla każdego filaru |
| Cztery widoki | jasne | duże nazwy ról i żółty panel |
| Second Coach, PGS | czarne | trzy warianty zagrania, pierścień 7 dni |
| 14 modułów | żółte | moduły rozstawione na boisku |
| Pytania | jasne | prosta lista |
| Zapis | czarne | piłka zbliża się do bramki z każdym wymaganym polem, zapis to gol |

## Zasady

- Grafika opiera się na liniach boiska, punktach i piłce. Bez ozdobnych kart, cieni i gradientów.
- Ruch zależy od przewijania i działa tylko, gdy scena jest widoczna. Teksty są widoczne także bez JavaScriptu.
- Przy systemowym ograniczeniu ruchu animacje są wyłączone.
- Na telefonie (do 860 px) boisko z modułami jest pionowe, a przycisk zapisu trzyma się dołu ekranu.

## Sprawdzone 2026-12-29

W przeglądarce opartej na Chromium: szerokości 1440, 390 i 320 px bez poziomego przewijania, zakładki myszą i strzałkami, błąd formularza, poprawny zapis z animacją, ograniczony ruch. Duplikat e-maila sprawdzony na poziomie API.

Niesprawdzone: Safari, Firefox, fizyczne telefony, czytniki ekranu, wpływ na liczbę zapisów.
