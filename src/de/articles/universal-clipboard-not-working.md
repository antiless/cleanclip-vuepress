---
canonicalUrl: 'https://cleanclip.cc/de/articles/universal-clipboard-not-working'
discuss: false
metaTitle: "Zwischenablage zwischen Mac und iPhone funktioniert nicht"
description: "Auf dem iPhone kopiert, aber am Mac kommt nichts an? Diese Einstellungen prüfst du der Reihe nach, damit die gemeinsame Zwischenablage wieder geht."
updated: '2026-12-25'
images: ["/demo/shots/universal.de.webp", "/demo/shots/handoff.de.webp", "/demo/shots/keyboard.de.webp"]
---

# Zwischenablage zwischen Mac und iPhone funktioniert nicht

*Aktualisiert am 25. Dezember 2026*

Auf einem Gerät kopieren, auf dem anderen einsetzen: Apple nennt das „allgemeine Zwischenablage“ (Universal Clipboard). Klappt es nicht, liegt es meist an einem dieser vier Punkte. Prüfe sie **auf beiden Geräten**:

<CcCheck><ul><li><span>Beide sind mit <b>demselben Apple Account</b> angemeldet.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>WLAN und Bluetooth</b> sind eingeschaltet.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>Handoff</b> ist eingeschaltet.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span>Die Geräte sind höchstens <b>10 Meter</b> voneinander entfernt.</span><div><label><input type="checkbox">Mac ↔ iPhone</label></div></li></ul><p>Stimmt alles, starte beide Geräte neu und versuche es mit einem kurzen Text.</p></CcCheck>

<CcDemo name="universal" lang="de" alt="Allgemeine Zwischenablage: eine auf dem iPhone kopierte Adresse, am Mac mit Befehl-V eingesetzt" />

## Handoff einschalten

Einen eigenen Schalter hat die allgemeine Zwischenablage nicht. Sie hängt an Handoff.

**Am Mac (ab macOS 13):** Öffne **Systemeinstellungen → Allgemein → AirDrop & Integration** (je nach Version **AirDrop & Handoff**) und aktiviere **Handoff zwischen diesem Mac und deinen iCloud-Geräten erlauben**.

**Auf iPhone und iPad:** Öffne **Einstellungen → Allgemein → AirPlay & Integration** (oder **AirPlay & Handoff**) und aktiviere **Handoff**.

<CcDemo name="handoff" lang="de" alt="Handoff ist in den Systemeinstellungen am Mac und in den iPhone-Einstellungen eingeschaltet" />

Ist es schon an, schalte es auf beiden Geräten aus, warte ein paar Sekunden und schalte es wieder ein.

## Die übrigen Punkte der Reihe nach

1. **Entsperre beide Geräte** und lass die Bildschirme an.
2. **Kopiere noch einmal und setze sofort ein.** Auf dem anderen Gerät bleibt die Kopie nur kurz. Kopierst du auf einem der beiden etwas anderes, wird sie ersetzt.
3. **Teste zuerst mit kurzem Text.** Kommt der an, eine große Datei aber nicht, ist die Verbindung in Ordnung. Schicke die Datei per AirDrop.
4. **Prüfe die Erlaubnis auf dem iPhone.** Hast du das Einsetzen einmal abgelehnt, öffne in den **Einstellungen** die App, in die du einsetzen willst, und sieh bei **Aus anderen Apps einsetzen** nach.
5. **Starte beide Geräte neu.**
6. **Installiere Systemupdates** auf beiden.
7. **Bei Geräten von Firma oder Schule** frag nach, ob Handoff dort abgeschaltet ist.

## Geht Kopieren und Einsetzen überhaupt?

Probiere es innerhalb einer App am Mac. Klappt auch das nicht, öffne die Aktivitätsanzeige, suche nach `pboard`, wähle den Eintrag und beende ihn. macOS startet ihn selbst neu. Mehr dazu in [unserer Anleitung zur Zwischenablage](/de/articles/mac-clipboard-guide-faq-tips-tricks.html).

## Was die allgemeine Zwischenablage nicht kann

Auch wenn alles läuft, ist sie für ein schnelles Einsetzen gedacht:

- Sie überträgt nur den letzten Eintrag. Eine Liste gibt es nicht.
- Nach kurzer Zeit ist der Eintrag weg.
- Beide Geräte müssen in der Nähe sein.

Was du morgens am Mac kopierst, holst du damit nachmittags nicht aufs iPhone. Dafür brauchst du einen Verlauf, der synchronisiert wird.

## Ein gemeinsamer Verlauf für Mac und iPhone

[CleanClip](/de/) hebt auf, was du kopierst, und gleicht es über deine eigene iCloud ab. Die Geräte müssen weder nah beieinander noch gleichzeitig eingeschaltet sein.

1. Installiere [CleanClip](/de/download.html) ([iPhone](https://ios.cleanclip.cc/)) auf Mac und iPhone.
2. Melde dich auf beiden mit demselben Apple Account an und schalte in den CleanClip-Einstellungen jeweils den iCloud-Sync ein.
3. Füge auf dem iPhone die CleanClip-Tastatur hinzu und erlaube den vollen Zugriff.

Was du am Mac kopierst, steht dann in der Tastatur auf dem iPhone, und ein Tipp setzt es ein. Umgekehrt öffnest du nach dem Kopieren auf dem iPhone einmal CleanClip oder die Tastatur, denn iOS lässt Apps die Zwischenablage nicht im Hintergrund lesen.

<CcDemo name="keyboard" lang="de" alt="Die CleanClip-Tastatur auf dem iPhone mit dem Verlauf" note="Gezeigt: CleanClip 3.0, erscheint bald" />

| | Allgemeine Zwischenablage | Verlauf in CleanClip |
|---|---|---|
| Einträge | Der letzte | Dein ganzer Verlauf |
| Verfügbar | Kurze Zeit | So lange du willst |
| Geräte in der Nähe | Ja, höchstens 10 Meter | Nein |
| Tempo | Sofort | So schnell iCloud abgleicht |
| Preis | Kostenlos im System | Kostenlos testen |

Beides verträgt sich. Nimm die allgemeine Zwischenablage für gerade eben Kopiertes und den Verlauf für alles andere.

## Häufige Fragen

### Müssen beide Geräte im selben WLAN sein?

Apple verlangt, dass WLAN und Bluetooth eingeschaltet und die Geräte nah beieinander sind. Dasselbe Netzwerk nennt Apple nicht als Bedingung.

### Wie lange bleibt eine Kopie verfügbar?

Laut Apple nur kurz oder bis du auf einem der Geräte etwas anderes kopierst. Setze sie also bald ein.

### Wie schalte ich die gemeinsame Zwischenablage aus?

Schalte Handoff auf dem Gerät aus, das nicht mitmachen soll. Handoff ist dann dort auch für andere Apps aus.

### Warum klappt es nur in eine Richtung?

Meist ist auf einem Gerät Handoff oder Bluetooth aus, oder eine App auf dem iPhone darf nicht einsetzen. Prüfe beide Geräte, nicht nur das, auf dem du einsetzt.

### Geht das auch mit Windows oder Android?

Nein, die allgemeine Zwischenablage funktioniert nur zwischen Apple-Geräten.

---

**Einmal alles kopieren und einsetzen, wo du es brauchst.** [CleanClip laden](/de/download.html)

**Weiterlesen**

- [Zwischenablage-Verlauf auf dem iPhone anzeigen](/de/articles/iphone-clipboard-history.html)
- [Zwischenablage-Verlauf am Mac anzeigen](/de/articles/how-to-view-clipboard-history-on-mac.html)
- [Wo ist die Zwischenablage am Mac?](/de/articles/mac-clipboard-guide-faq-tips-tricks.html)
