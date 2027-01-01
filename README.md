# KidsDrawApp

Eine bunte Mal-App für Kinder von 3 bis 5 Jahren. Sie läuft direkt im Browser, ist für Touch-Bedienung ausgelegt und benötigt keine Installation oder zusätzlichen Packages.

## Version 1

- Vier ausfüllbare SVG-Motive: Hund, Katze, Dino und Auto
- Große Farbpalette und kindgerechte Schaltflächen
- Freihand-Pinsel und Radierer auf einer separaten Canvas-Ebene
- Rückgängig-Funktion pro Motiv
- Eigener Farb- und Strichverlauf für jedes Motiv, auch nach einem Motivwechsel
- PNG-Export des ausgefüllten Motivs inklusive gemalter Striche in 1600 × 1200 Pixeln
- Maus-, Touch- und Tastaturbedienung für die Ausmalflächen

## Starten

`index.html` in einem aktuellen Browser öffnen. Ein Build-Schritt oder Server ist nicht erforderlich.

Alternativ kann die App lokal über Loopback gestartet werden:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Danach `http://127.0.0.1:8000` öffnen.

## Bedienung

1. Oben ein Motiv auswählen.
2. Eine Farbe auswählen und mit **Füllen** einzelne Flächen antippen.
3. Mit **Pinsel** frei auf das Bild malen oder mit **Radierer** gemalte Striche entfernen.
4. **Zurück** macht den letzten Füll- oder Mal-Schritt rückgängig.
5. **Speichern** lädt das fertige Bild als PNG-Datei herunter.

Der Radierer entfernt nur Pinselstriche, nicht die Farben der SVG-Ausmalflächen.

## Projektdateien

- `index.html`: barrierearme Bedienoberfläche und Symbole
- `styles.css`: responsives, touchfreundliches Layout
- `motifs.js`: SVG-Motive mit einzeln ausfüllbaren Formen
- `app.js`: Werkzeuge, Motivzustände, Undo und PNG-Export
