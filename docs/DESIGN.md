# Clubovia: historia jednego zawodnika

## Założenia

- **Cel strony:** kontakt do trenerów i osób decyzyjnych w akademiach piłkarskich. Jedyna akcja to zapis na listę beta.
- **Pomysł:** przez całą stronę idzie jeden zawodnik, Kacper M. z U17. Każda główna scena łączy osobę z ekranem systemu.
- **Uczciwość:** nie ma jeszcze prawdziwych ekranów ani akademii, które testują system. Ekrany są zaprojektowane na potrzeby strony i podpisane jako przykład. Nie ma opinii, logotypów ani liczb klientów.
- **Dlaczego tak:** porównanie 11 stron (m.in. ProTrainUp, 360Player, Hudl, Teamworks, WHOOP, Linear). Mocne strony pokazują produkt i człowieka od razu, mają mało tekstu i jeden styl.

## Przebieg strony

| Scena | Zdjęcie | Ekran |
|---|---|---|
| 1. Start | zawodnik wychodzi z tunelu | góra profilu zawodnika |
| 2. Jedna historia | brak | profil: rozwój w sezonie, co teraz, obecność, składki |
| 3. Trening mentalny | osobne dla każdego z pięciu tematów | samoocena i ocena trenera, cel, nawyk, trudność, cel na sezon |
| 4. Second Coach | trenerka z zawodnikiem | pytanie i trzy warianty gry |
| 5. Dyrektor i rodzic | ojciec z córką po treningu | cała akademia: drużyny, składki, dokumenty, koszty |
| 6. Wartości | drużyna w kole | pięć wartości i zachowania zawodnika, trenera, rodzica |
| 7. Zapis | radość po golu | formularz i trzy pytania |

Sekcje z filarami, 14 modułami i czterema widokami zniknęły. Najważniejsze funkcje widać na ekranach.

## Zasady

- Tło `#0d0e0d`, jasne okna systemu `#f6f6f3`, jeden krój Archivo. Nagłówki do 66 px, grubość 520.
- Żółty `#F5C518` tylko na przyciskach, danych zawodnika i wybranej zakładce.
- Bez ikon ozdobnych i rysunkowych boisk. Schemat boiska jest tylko tam, gdzie pokazuje wariant gry.
- Dane na ekranach muszą się zgadzać: suma drużyn równa się 130 zawodnikom, 122 opłaconym składkom i 6 brakom.
- Ruch: wykres rysuje się raz, a oceny trenera rozchodzą się przy przewijaniu. Przy ograniczeniu ruchu wszystko stoi.
- Bez JavaScriptu wszystkie tematy treningu mentalnego są widoczne jeden pod drugim.

## Do potwierdzenia przez właściciela

- Treść treningu mentalnego i to, że „dywersyfikacja odroczona” z notatki oznacza odroczoną gratyfikację.
- Użycie nazw klubów na stronie sprzedażowej. Wartości sprawdzone 29 grudnia 2026 na oficjalnych stronach, nazwy uproszczone.
- Zakres pomocy w ustalaniu wartości.
- Czy funkcje pokazane na ekranach będą w wersji beta.

## Sprawdzone

- Chromium i WebKit (silnik Safari), szerokości 1440 i 390: nic nie wychodzi poza ekran, przełączniki i komunikat formularza działają, zdjęcia się wczytują.
- Tekst: 725 słów razem z ekranami i ukrytymi zakładkami.
- Niesprawdzone: Firefox, aplikacja Safari i prawdziwe telefony.
