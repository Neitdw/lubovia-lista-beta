# Clubovia: historia jednego zawodnika

## Założenia

- **Cel strony:** kontakt do trenerów i osób decyzyjnych w akademiach piłkarskich. Jedyna akcja to zapis na listę beta.
- **Pomysł:** przez całą stronę idzie jeden zawodnik, Kacper M. z U17. Każda główna scena łączy osobę z ekranem systemu.
- **Uczciwość:** nie ma jeszcze prawdziwych ekranów ani akademii, które testują system. Ekrany są zaprojektowane na potrzeby strony i podpisane jako przykład. Nie ma opinii, logotypów ani liczb klientów.
- **Dlaczego tak:** porównanie 11 stron (m.in. ProTrainUp, 360Player, Hudl, Teamworks, WHOOP, Linear). Mocne strony pokazują produkt i człowieka od razu, mają mało tekstu i jeden styl.

## Przebieg strony

Podstawa: dokument „Academy OS, pełna wizja v5.0”. Każda scena mieści się na jednym ekranie komputera.

| Scena | Co pokazuje |
|---|---|
| 1. Start | zawodnik w tunelu i cztery dane z jego tygodnia |
| 2. Profil | rozwój w sezonie, co teraz, obecność, składki |
| 3. Wartości klubów | osobny zestaw każdego klubu i miejsce na własny |
| 4. Przepływ wartości | zarząd, trener, trening, zawodnik, przegląd |
| 5. Trening mentalny | samoświadomość, samorozwój, nawyki, flow, odroczona gratyfikacja |
| 6. Player’s Code | Tożsamość, Reakcja, Wykonanie i 7-dniowy sprint |
| 7. Motoryka | trzy sprinty na 30 metrów oraz droga od potrzeby do efektu |
| 8. Rozwój trenera | samoocena, ocena koordynatora, następny krok |
| 9. Second Coach | źródła, pytanie i trzy warianty gry |
| 10. Dyrektor i rodzic | drużyny, składki, dokumenty, koszty |
| 11. Zapis | formularz, pod nim cztery pytania |

## Zasady

- Tło `#0d0e0d`, jasne okna systemu `#f6f6f3`, jeden krój Archivo. Nagłówki do 66 px, grubość 520.
- Żółty `#F5C518` tylko na przyciskach, danych zawodnika i wybranej zakładce.
- Bez ikon ozdobnych i rysunkowych boisk. Schemat boiska jest tylko tam, gdzie pokazuje wariant gry.
- Dane na ekranach muszą się zgadzać: suma drużyn równa się 130 zawodnikom, 122 opłaconym składkom i 6 brakom.
- Ruch: wykres rysuje się raz, oceny rozchodzą się przy przewijaniu, wartość przechodzi przez pięć kroków, a sprint trwa 4,28 s. Przy ograniczeniu ruchu wszystko stoi.
- Bez JavaScriptu wszystkie tematy treningu mentalnego są widoczne jeden pod drugim.

## Nazwy klubów

Właściciel zgodził się 29 grudnia 2026 na nazwy klubów, bez linków do ich stron. Wartości sprawdzone tego dnia, nazwy uproszczone. Źródła:

- Barcelona: https://www.fcbarcelona.com/en/card/1602330/values
- Real Madryt: https://www.realmadrid.com/en-US/the-club/values
- Juventus Academy: https://www.juventus.com/it/academy/filosofia
- Atalanta: https://www.atalanta.it/news/inaugurata-ufficialmente-laccademia-favini

## Do potwierdzenia przez właściciela

- Treść treningu mentalnego i to, że „dywersyfikacja odroczona” z notatki oznacza odroczoną gratyfikację.
- Zakres pomocy w ustalaniu wartości.
- Zakres pierwszej wersji. Według dokumentu Second Coach i płatności online są w drugim etapie, i tak mówi strona.

## Sprawdzone

- WebKit (silnik Safari): 1440×800, 1366×640 i 1000×768, każda scena ma dokładnie jeden ekran. Telefon 390×760: większość scen ma około jednego ekranu, Second Coach do 855 px.
- Tekst: 988 słów razem z ekranami i ukrytymi zakładkami.
- Niesprawdzone: Firefox, aplikacja Safari i prawdziwe telefony.
