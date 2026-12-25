---
canonicalUrl: 'https://cleanclip.cc/de/articles/mac-paste-without-formatting'
discuss: false
metaTitle: "Ohne Formatierung einfügen am Mac: Word, Excel, Mail, Pages"
description: "Mit Option-Umschalt-Command-V fügst du am Mac Text ohne Formatierung ein. In Word, Excel und Google Docs gelten andere Kürzel. So wird es zum Standard."
updated: '2026-12-25'
images: ["/demo/shots/match.de.webp", "/demo/shots/appkeys.de.webp", "/demo/shots/plain.de.webp"]
---

# Ohne Formatierung einfügen am Mac

*Aktualisiert am 25. Dezember 2026*

Drücke <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> statt <kbd>⌘</kbd><kbd>V</kbd>. Dann kommt nur der Text an und übernimmt Schrift, Größe und Farbe seiner Umgebung. Im Menü heißt das **Bearbeiten → Einsetzen und Stil anpassen**.

<CcDemo name="match" lang="de" alt="Derselbe Text mit Befehl-V und mit Wahl-Umschalt-Befehl-V eingesetzt, dazu „Einsetzen und Stil anpassen“ im Menü „Bearbeiten“" />

Word, Excel und Google Docs haben eigene Tastenkürzel.

## Tastenkürzel nach App

| App | Ohne Formatierung einfügen |
|---|---|
| Mail, Notizen, Pages, Keynote, TextEdit | <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Word | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Excel | <kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd>, dann „Werte“ oder „Text“ |
| Google Docs | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Andere Apps | Im Menü „Bearbeiten“ nachsehen |

Passiert nichts, öffne das Menü „Bearbeiten“. Der Befehl heißt je nach App anders: „Einsetzen und Stil anpassen“, „Als reinen Text einfügen“ oder „Inhalte einfügen“. Ist er grau, liegt kein Text in der Zwischenablage.

## Hier ausprobieren

<CcPaste><div class="tp" data-tp hidden><div class="tp-a"><p class="tp-s"><b style="font-size:27px;font-weight:700;color:#C4266B">Bis Freitag 30 % Rabatt</b></p><button type="button" class="tp-c"><span>Kopieren</span><i>Kopiert</i></button></div><div><div class="tp-e" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Hier klicken und einsetzen" data-ph="Hier klicken und einsetzen" spellcheck="false"></div><div class="tp-r"><button type="button" data-m="rich" aria-label="Mit Formatierung einsetzen"><span class="ks"><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="plain" aria-label="Nur den Text einsetzen"><span class="ks"><kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="x">Leeren</button></div></div></div></CcPaste>

## In Word nur den Text einfügen

Drücke <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>. Kennt deine ältere Version das Kürzel nicht, füge normal ein, klicke auf die kleine Schaltfläche neben dem Text und wähle **Nur Text übernehmen**. Oder öffne mit <kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd> **Inhalte einfügen** und wähle **Unformatierter Text**.

## In Excel nur Werte einfügen

<kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd> öffnet **Inhalte einfügen**. Mit **Werte** kommen nur die Ergebnisse an, ohne Formeln, Farben und Rahmen. Bei Text von einer Webseite steht dort stattdessen **Text**.

## Immer ohne Formatierung einfügen

In macOS kannst du einem Menübefehl ein neues Tastenkürzel geben. So passt <kbd>⌘</kbd><kbd>V</kbd> jedes Mal den Stil an.

1. Öffne **Systemeinstellungen → Tastatur → Tastaturkurzbefehle** und wähle **App-Tastaturkurzbefehle**.
2. Klicke auf **+** und wähle eine App oder **Alle Programme**.
3. Gib bei **Menütitel** `Einsetzen und Stil anpassen` ein, genau wie im Menü. In Apps mit englischer Oberfläche heißt es `Paste and Match Style`.
4. Klicke in das Feld für das Kürzel, drücke <kbd>⌘</kbd><kbd>V</kbd> und klicke auf „Fertig“.

<CcDemo name="appkeys" lang="de" alt="App-Kurzbefehle in den Systemeinstellungen: „Einsetzen und Stil anpassen“ liegt auf Befehl-V" />

Das wirkt nur in Apps, deren Menübefehl genau so heißt, also nicht in Word und Excel. In manchen Apps lassen sich Bilder danach nicht mehr mit <kbd>⌘</kbd><kbd>V</kbd> einsetzen. Teste es zuerst mit einer App. Zum Rückgängigmachen wählst du das Kürzel in derselben Liste und klickst auf **−**.

## Formatierung vor dem Einfügen entfernen

Fehlt der Befehl in einer App, entferne die Formatierung vorher. Kopiere den Text, öffne das Terminal und führe `pbpaste | pbcopy` aus. Danach liegt nur noch reiner Text in der Zwischenablage, und das normale <kbd>⌘</kbd><kbd>V</kbd> genügt überall.

## In jeder App mit demselben Kürzel

Brauchst du das mehrmals am Tag, ist ein Clipboard Manager bequemer, weil das Kürzel überall gleich ist. In [CleanClip](/de/):

- **Einmal:** Öffne mit <kbd>⌘</kbd><kbd>;</kbd> deine letzten Kopien, wähle eine und drücke <kbd>⇧</kbd><kbd>↩</kbd>.
- **Immer:** Schalte unter **Settings → Paste Format** den reinen Text ein. Alles, was du aus CleanClip einsetzt, kommt dann ohne Formatierung an.

<CcDemo name="plain" lang="de" alt="Einen Eintrag aus CleanClip als reinen Text einsetzen" note="Gezeigt: CleanClip 3.0, erscheint bald" />

Das Original behält im Verlauf seine Formatierung. Du kannst es später also auch mit Schrift und Farben einsetzen.

## Häufige Fragen

### Wie lautet das Tastenkürzel für „ohne Formatierung einfügen“ am Mac?

<kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> in den Apps von Apple und vielen anderen. In Word und Google Docs ist es <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>.

### Gibt es Strg + Umschalt + V am Mac?

Am nächsten kommt <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>, das in Word und Google Docs funktioniert. Passiert nichts, nimm <kbd>⌥</kbd> dazu.

### Warum sieht der Text trotzdem anders aus?

„Einsetzen und Stil anpassen“ richtet sich nach dem Text um den Cursor. In einer fetten Zeile wird auch der neue Text fett. Zeilenumbrüche und Leerzeichen bleiben, denn sie gehören zum Text.

### Bleiben Links erhalten?

Nein. Aus verlinktem Text wird normaler Text, die Adresse geht verloren. Kopiere bei Bedarf den Link selbst.

### Wie geht das auf dem iPhone?

In manchen Apps hältst du den Finger auf das Textfeld und wählst **Einsetzen und Stil anpassen**. Fehlt der Befehl, setze den Text erst in ein reines Textfeld ein und kopiere ihn von dort.

---

**Einmal alles kopieren und einsetzen, wo du es brauchst.** [CleanClip laden](/de/download.html)

**Weiterlesen**

- [Wo ist die Zwischenablage am Mac?](/de/articles/mac-clipboard-guide-faq-tips-tricks.html)
- [Mehrere Sachen kopieren und einsetzen am Mac](/de/articles/copy-and-paste-multiple-items-on-mac.html)
- [Zwischenablage-Verlauf am Mac anzeigen](/de/articles/how-to-view-clipboard-history-on-mac.html)
