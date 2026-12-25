---
canonicalUrl: 'https://cleanclip.cc/de/articles/mac-clipboard-guide-faq-tips-tricks'
discuss: false
metaTitle: "Zwischenablage am Mac öffnen, leeren und nutzen"
description: "Wo die Zwischenablage am Mac ist, wie du sie öffnest und löschst, ohne Formatierung einsetzt, Screenshots direkt kopierst und sie mit dem iPhone teilst."
updated: '2026-12-25'
images: ["/demo/shots/finder.de.webp", "/demo/shots/match.de.webp", "/demo/shots/universal.de.webp", "/demo/shots/spotlight.de.webp"]
---

# Wo ist die Zwischenablage am Mac?

*Aktualisiert am 25. Dezember 2026*

Die Zwischenablage hat keine eigene App. Sie arbeitet im Hintergrund und merkt sich nur, was du zuletzt kopiert hast. Zum Ansehen öffnest du den Finder und wählst **Bearbeiten → Zwischenablage einblenden**. Ab macOS 26 zeigt <kbd>⌘</kbd><kbd>Leertaste</kbd> und dann <kbd>⌘</kbd><kbd>4</kbd> eine Liste der letzten Einträge.

<CcDemo name="finder" lang="de" alt="Das Finder-Fenster „Zwischenablage einblenden“ mit dem zuletzt kopierten Text" />

## Tastenkürzel für die Zwischenablage

| Was du willst | Was du drückst |
|---|---|
| Kopieren | <kbd>⌘</kbd><kbd>C</kbd> |
| Ausschneiden | <kbd>⌘</kbd><kbd>X</kbd> |
| Einsetzen | <kbd>⌘</kbd><kbd>V</kbd> |
| Ohne Formatierung einsetzen | <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> in den meisten Apps |
| Datei im Finder bewegen | <kbd>⌘</kbd><kbd>C</kbd>, dann <kbd>⌥</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Teil des Bildschirms kopieren | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> |
| Ganzen Bildschirm kopieren | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>3</kbd> |
| Verlauf öffnen, ab macOS 26 | <kbd>⌘</kbd><kbd>Leertaste</kbd>, dann <kbd>⌘</kbd><kbd>4</kbd> |

## Screenshot direkt in die Zwischenablage

<kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> speichert einen Screenshot als Datei auf dem Schreibtisch. Nimmst du <kbd>⌃</kbd> dazu, landet er in der Zwischenablage: Drücke <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd>, wähle einen Bereich und setze ihn mit <kbd>⌘</kbd><kbd>V</kbd> in einen Chat, eine E-Mail oder ein Dokument ein.

## Ohne Formatierung einsetzen

Text von einer Webseite bringt Schrift und Farben mit. Mit <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> kommen nur die Wörter an, im Stil der Stelle, an der du sie einsetzt. Im Menü heißt das **Bearbeiten → Einsetzen und Stil anpassen**. Manche Apps nutzen ein anderes Kürzel. Tut sich nichts, sieh im Menü „Bearbeiten“ nach. Die Kürzel für Word, Excel und andere stehen unter [Ohne Formatierung einfügen](/de/articles/mac-paste-without-formatting.html).

<CcDemo name="match" lang="de" alt="Derselbe Text mit Befehl-V und mit Wahl-Umschalt-Befehl-V eingesetzt, dazu „Einsetzen und Stil anpassen“ im Menü „Bearbeiten“" />

## Zwischenablage löschen

- **Den aktuellen Eintrag:** Kopiere etwas anderes, dann ist er ersetzt. Ganz leeren kannst du sie im Terminal mit `pbcopy < /dev/null`.
- **Den Verlauf ab macOS 26:** Öffne **Systemeinstellungen → Spotlight** und klicke auf **Zwischenablageverlauf löschen**.
- **In einem Clipboard Manager:** Lösche dort einzelne Einträge oder lege fest, wie lange sie bleiben.

## Auf dem iPhone kopieren, am Mac einsetzen

Das macht die allgemeine Zwischenablage. Melde dich auf beiden Geräten mit demselben Apple Account an, schalte WLAN, Bluetooth und Handoff ein und lass sie nah beieinander. Kopiere auf dem einen und setze gleich danach auf dem anderen ein. Übertragen wird nur der letzte Eintrag, und nur für kurze Zeit. [Das prüfst du, wenn es nicht funktioniert](/de/articles/universal-clipboard-not-working.html).

<CcDemo name="universal" lang="de" alt="Allgemeine Zwischenablage: eine auf dem iPhone kopierte Adresse, am Mac mit Befehl-V eingesetzt" />

## Mehr sehen als den letzten Eintrag

Ab macOS 26 reicht der Verlauf bis zu 7 Tage zurück. Die Schritte stehen unter [Zwischenablage-Verlauf am Mac anzeigen](/de/articles/how-to-view-clipboard-history-on-mac.html). Für ältere Macs, oder wenn du länger aufbewahren willst, nimmst du einen Clipboard Manager. [CleanClip](/de/) öffnet sich neben dem Cursor und setzt per Zahl ein. Wir [vergleichen auch die wichtigsten Apps](/de/articles/best-clipboard-managers-mac-2024.html).

<CcDemo name="spotlight" lang="de" alt="Zwischenablage-Verlauf in Spotlight unter macOS 26: Befehl-Leertaste, dann Befehl-4" />

## Häufige Fragen

### Ist die Zwischenablage nach einem Neustart weg?

Ja, der aktuelle Eintrag ist dann weg. Ein Clipboard Manager speichert seinen Verlauf auf der Festplatte, er ist auch danach noch da.

### Kopieren und Einsetzen geht nicht mehr. Was tun?

Probiere zuerst eine andere App, um zu sehen, ob nur eine betroffen ist. Öffne dann die Aktivitätsanzeige, suche `pboard`, wähle es aus und beende es. macOS startet es von selbst neu. Hilft das nicht, starte den Mac neu.

### Wie viel passt in die Zwischenablage?

Ein Eintrag. Jede Kopie ersetzt die vorige. Der Verlauf in Spotlight und Clipboard Manager führen daneben eine eigene Liste.

---

**Einmal alles kopieren und einsetzen, wo du es brauchst.** [CleanClip laden](/de/download.html)

**Weiterlesen**

- [Zwischenablage-Verlauf am Mac anzeigen](/de/articles/how-to-view-clipboard-history-on-mac.html)
- [Ohne Formatierung einfügen am Mac](/de/articles/mac-paste-without-formatting.html)
- [Zwischenablage zwischen Mac und iPhone funktioniert nicht](/de/articles/universal-clipboard-not-working.html)
