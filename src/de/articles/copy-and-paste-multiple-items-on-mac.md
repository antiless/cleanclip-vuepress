---
canonicalUrl: 'https://cleanclip.cc/de/articles/copy-and-paste-multiple-items-on-mac'
discuss: false
metaTitle: "Mehrere Sachen gleichzeitig kopieren am Mac"
description: "Der Mac merkt sich immer nur eine Kopie. So kopierst du mehrere Sachen und setzt sie der Reihe nach ein, mit Bordmitteln oder mit einer Warteschlange."
updated: '2026-12-25'
images: ["/demo/shots/select.de.webp", "/demo/shots/queue.de.webp", "/demo/shots/form.de.webp", "/demo/shots/split.de.webp", "/demo/shots/merge.de.webp"]
---

# Mehrere Sachen kopieren und einsetzen am Mac

*Aktualisiert am 25. Dezember 2026*

In die Zwischenablage am Mac passt **genau ein Eintrag**. Kopierst du etwas Neues, ist das Alte weg. Für mehrere Sachen gibt es drei Wege:

- **Alles in einem Dokument:** Halte <kbd>⌘</kbd> gedrückt, markiere die Stellen nacheinander und kopiere sie zusammen.
- **Ab macOS 26:** Kopiere eins nach dem anderen und hole dir jedes aus dem Verlauf in Spotlight.
- **Aus verschiedenen Quellen, der Reihe nach:** Nimm einen Clipboard Manager mit Warteschlange. Kopiere erst alles und drücke dann <kbd>⌘</kbd><kbd>V</kbd> einmal pro Eintrag.

## Mehrere Stellen markieren und zusammen kopieren

Das geht in TextEdit, Pages und Word, wenn alles im selben Dokument steht.

1. Markiere die erste Stelle.
2. Halte <kbd>⌘</kbd> gedrückt und ziehe über die nächste. Wiederhole das für die übrigen.
3. Drücke <kbd>⌘</kbd><kbd>C</kbd>, geh an die gewünschte Stelle und drücke <kbd>⌘</kbd><kbd>V</kbd>. Alles kommt zusammen an.

<CcDemo name="select" lang="de" alt="Drei mit der Befehlstaste markierte Stellen, zusammen in eine E-Mail eingesetzt" />

Mit Dateien geht es genauso: Klicke sie im Finder mit gedrückter <kbd>⌘</kbd>-Taste an, dann kopierst und setzt du alle auf einmal ein. Auf den meisten Webseiten klappt diese Auswahl nicht.

## Ausgeschnittenes in Word sammeln

Word für Mac hat dafür eine eigene Funktion, die „Sammlung“ (Spike). Markiere etwas und drücke <kbd>⌘</kbd><kbd>F3</kbd>. Word schneidet es aus und hebt es auf. Das geht beliebig oft. Mit <kbd>⇧</kbd><kbd>⌘</kbd><kbd>F3</kbd> setzt du alles zusammen ein. Auf dem MacBook brauchst du eventuell zusätzlich <kbd>fn</kbd>. Der Text wird ausgeschnitten, nicht kopiert, und es funktioniert nur in Word.

## Den Verlauf in macOS 26 nutzen

Kopiere alles nacheinander. Drücke dann <kbd>⌘</kbd><kbd>Leertaste</kbd> und <kbd>⌘</kbd><kbd>4</kbd>, und du siehst eine Liste. Wähle einen Eintrag, drücke <kbd>⌘</kbd><kbd>C</kbd>, geh zurück und setze ihn ein. Danach kommt der nächste.

Für zwei oder drei Sachen reicht das. Bei zehn öffnest du Spotlight zehnmal. Wie du den Verlauf einschaltest, steht in [Zwischenablage-Verlauf am Mac anzeigen](/de/articles/how-to-view-clipboard-history-on-mac.html).

## Erst alles kopieren, dann der Reihe nach einsetzen

Eine Warteschlange erspart dir das Hin und Her. In [CleanClip](/de/) heißt sie Paste Queue:

1. Drücke <kbd>⌘</kbd><kbd>'</kbd>, um Paste Queue zu öffnen.
2. Kopiere nacheinander, was du brauchst, aus beliebigen Apps. Jede Kopie reiht sich ein.
3. Geh dorthin, wo alles hin soll, und drücke <kbd>⌘</kbd><kbd>V</kbd>. Der erste Eintrag wird eingesetzt, beim nächsten Druck der zweite und so weiter.

<CcDemo name="queue" lang="de" alt="CleanClip Paste Queue: mehreres kopieren, dann mit Befehl-V der Reihe nach einsetzen" note="Gezeigt: CleanClip 3.0, erscheint bald" />

Egal wie viele es sind: Du wechselst nur einmal das Fenster. Das klappt mit Text, Bildern und Dateien.

## Formulare und Tabellen ausfüllen

In den Optionen der Paste Queue legst du fest, welche Taste nach jedem Einsetzen gedrückt wird:

- **Tab** springt ins nächste Feld, für Webformulare und Tabellenzeilen.
- **Return** springt nach unten, für eine Tabellenspalte.

<CcDemo name="form" lang="de" alt="Formular ausfüllen: Jedes Befehl-V setzt einen Eintrag ein und springt ins nächste Feld" note="Gezeigt: CleanClip 3.0, erscheint bald" />

Du drückst nur noch <kbd>⌘</kbd><kbd>V</kbd>, der Cursor wandert von selbst weiter.

## Eine Liste in einzelne Einträge teilen

Stehen Name, Telefonnummer und Adresse schon in drei Zeilen untereinander, musst du nicht dreimal kopieren. Markiere alles und drücke <kbd>⇧</kbd><kbd>⌘</kbd><kbd>C</kbd>. Jede Zeile wird ein eigener Eintrag, den du [einzeln einsetzen](/de/docs/cleanclip/mac/features/pastestack-split.html) kannst.

<CcDemo name="split" lang="de" alt="Mehrere Textzeilen, in einzelne Einträge der Paste Queue geteilt" note="Gezeigt: CleanClip 3.0, erscheint bald" />

## Mehrere Einträge als einen Text einsetzen

Manchmal willst du das Gegenteil: zehn Zitate in einem Absatz oder einer Liste. Klicke sie im Fenster von CleanClip mit gedrückter <kbd>⌘</kbd>-Taste an und setze sie zusammengefügt ein. Was dazwischen steht, etwa ein Zeilenumbruch oder ein Tab, bestimmst du.

<CcDemo name="merge" lang="de" alt="Mehrere Einträge in CleanClip ausgewählt und als ein Text eingesetzt" note="Gezeigt: CleanClip 3.0, erscheint bald" />

## Welcher Weg passt

| Du willst | Nimm |
|---|---|
| Mehrere Stellen aus einem Dokument kopieren | <kbd>⌘</kbd> und markieren |
| Eine frühere Kopie wiederfinden | Spotlight, ab macOS 26 |
| Viel von einer App in eine andere bringen | Paste Queue |
| Formulare oder Tabellen ausfüllen | Paste Queue mit Tab oder Return |
| Viele Kopien zu einem Text machen | Zusammengefügt einsetzen |

## Häufige Fragen

### Kann ich am Mac zwei Sachen gleichzeitig kopieren?

Von Haus aus nicht. In die Zwischenablage passt ein Eintrag, die zweite Kopie ersetzt die erste. Zwei Stellen im selben Dokument markierst du mit gedrückter <kbd>⌘</kbd>-Taste. Aus verschiedenen Quellen bleiben beide nur mit einem Verlauf erhalten.

### Gibt es am Mac einen Paste Stack?

In macOS nicht. Einige Clipboard Manager haben so etwas, unter Namen wie Paste Stack oder Paste Queue. In CleanClip wird zuerst eingesetzt, was du zuerst kopiert hast.

### Wie setze ich mehrere Einträge mit einem Kürzel ein?

Öffne die Paste Queue, kopiere alles und drücke <kbd>⌘</kbd><kbd>V</kbd> einmal pro Eintrag. Soll alles auf einmal erscheinen, füge die Einträge vorher zusammen.

### Geht das auch auf älteren Macs?

Das Markieren mit <kbd>⌘</kbd> geht auf jedem Mac. Der Verlauf in Spotlight braucht macOS 26. [CleanClip](/de/download.html) läuft ab macOS 12, und du kannst es kostenlos testen.

---

**Einmal alles kopieren und einsetzen, wo du es brauchst.** [CleanClip laden](/de/download.html)

**Weiterlesen**

- [Zwischenablage-Verlauf am Mac anzeigen](/de/articles/how-to-view-clipboard-history-on-mac.html)
- [Ohne Formatierung einfügen am Mac](/de/articles/mac-paste-without-formatting.html)
- [Welcher Clipboard Manager ist der beste für den Mac?](/de/articles/best-clipboard-managers-mac-2024.html)
