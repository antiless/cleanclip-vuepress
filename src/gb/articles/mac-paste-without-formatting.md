---
canonicalUrl: 'https://cleanclip.cc/gb/articles/mac-paste-without-formatting'
discuss: false
metaTitle: "How to Paste Without Formatting on Mac (Word, Excel, Mail)"
description: "Press Option-Shift-Command-V to paste plain text on a Mac. Word, Excel and Google Docs use other shortcuts. Here they are, plus how to make it the default."
updated: '2026-12-25'
images: ["/demo/shots/match.en.webp", "/demo/shots/appkeys.en.webp", "/demo/shots/plain.en.webp"]
---

# How to paste without formatting on Mac

*Updated December 25, 2026*

Press <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> instead of <kbd>⌘</kbd><kbd>V</kbd>. Only the words are pasted, and they take on the font, size and color of the text around them. In the menu bar it is **Edit → Paste and Match Style**.

<CcDemo name="match" lang="en" alt="The same text pasted with Command-V and with Option-Shift-Command-V, and Paste and Match Style in the Edit menu" />

Word, Excel and Google Docs use their own shortcuts.

## Shortcuts by app

| App | Paste without formatting |
|---|---|
| Mail, Notes, Pages, Keynote, TextEdit | <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Word | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Excel | <kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd>, then choose Values or Text |
| Google Docs | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Other apps | Look in the Edit menu |

If the shortcut does nothing, open the Edit menu. Apps name the command differently: Paste and Match Style, Paste as Plain Text, or Paste Special. If it is gray, there is no text on the clipboard.

## Try it here

<CcPaste><div class="tp" data-tp hidden><div class="tp-a"><p class="tp-s"><b style="font-size:27px;font-weight:700;color:#C4266B">30% off until Friday</b></p><button type="button" class="tp-c"><span>Copy</span><i>Copied</i></button></div><div><div class="tp-e" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Click here and paste" data-ph="Click here and paste" spellcheck="false"></div><div class="tp-r"><button type="button" data-m="rich" aria-label="Paste with formatting"><span class="ks"><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="plain" aria-label="Paste text only"><span class="ks"><kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="x">Clear</button></div></div></div></CcPaste>

## Paste text only in Word

Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>. In an older version without this shortcut, paste as usual, click the small button that appears next to the text, and choose **Keep Text Only**. You can also press <kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd> for **Paste Special** and pick **Unformatted Text**.

## Paste values in Excel

<kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd> opens **Paste Special**. Choose **Values** to paste the results without formulas, colors and borders. For text copied from a web page, the dialog offers **Text** instead.

## Make plain paste the default

macOS lets you give a menu command a new shortcut, so <kbd>⌘</kbd><kbd>V</kbd> can match the style every time.

1. Open **System Settings → Keyboard → Keyboard Shortcuts** and select **App Shortcuts**.
2. Click **+**. Choose one app, or **All Applications**.
3. In **Menu title**, type `Paste and Match Style`, exactly as it appears in the menu.
4. Click the shortcut field, press <kbd>⌘</kbd><kbd>V</kbd>, and click Done.

<CcDemo name="appkeys" lang="en" alt="App Shortcuts in System Settings: Paste and Match Style set to Command-V" />

It only works in apps that have a command with exactly this name, so it does not cover Word or Excel. Some apps also stop pasting pictures with <kbd>⌘</kbd><kbd>V</kbd> afterwards. Try it with one app first. To undo it, select the shortcut in the same list and click **−**.

## Strip the formatting before you paste

If an app has no such command, clean the text first. Copy it, open Terminal, and run `pbpaste | pbcopy`. The clipboard now holds plain text, and an ordinary <kbd>⌘</kbd><kbd>V</kbd> pastes it anywhere.

## Paste plain text in any app

If you do this many times a day, a clipboard manager is easier, because the shortcut is the same everywhere. In [CleanClip](/gb/):

- **Once:** press <kbd>⌘</kbd><kbd>;</kbd> to open your recent copies, select one, and press <kbd>⇧</kbd><kbd>↩</kbd>.
- **Every time:** turn on plain text in **Settings → Paste Format**. Anything you paste from CleanClip then comes without formatting.

<CcDemo name="plain" lang="en" alt="Pasting an item from CleanClip as plain text" note="Shown: CleanClip 3.0, coming soon" />

The original keeps its formatting in your history, so you can still paste it with fonts and colors later.

## FAQ

### What is the shortcut to paste as plain text on Mac?

<kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> in Apple’s apps and many others. In Word and Google Docs it is <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>.

### Is there a Ctrl + Shift + V on Mac?

The closest is <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>, which works in Word and Google Docs. Where it does nothing, add <kbd>⌥</kbd>.

### Why does the pasted text still look different?

Paste and Match Style follows the text around the cursor. If the line you paste into is bold, the new text is bold too. Line breaks and spaces also stay, because they are part of the text.

### Does it keep links?

No. A linked word becomes plain text and the address is lost. Copy the link itself if you need it.

### How do I paste without formatting on iPhone?

In some apps, touch and hold and choose **Paste and Match Style**. Where it is missing, paste into a plain text field first, then copy it from there.

---

**Copy everything once. Paste it where you need it.** [Download CleanClip](/gb/download.html)

**Read next**

- [Where is the clipboard on Mac?](/gb/articles/mac-clipboard-guide-faq-tips-tricks.html)
- [How to copy and paste multiple items on Mac](/gb/articles/copy-and-paste-multiple-items-on-mac.html)
- [How to view clipboard history on Mac](/gb/articles/how-to-view-clipboard-history-on-mac.html)
