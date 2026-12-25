---
canonicalUrl: 'https://cleanclip.cc/gb/articles/mac-clipboard-guide-faq-tips-tricks'
discuss: false
metaTitle: "Where Is the Clipboard on Mac? Open, Paste and Clear It"
description: "How to open the clipboard on a Mac, paste without formatting, copy a screenshot straight to it, share it with your iPhone, and clear it."
updated: '2026-12-25'
images: ["/demo/shots/finder.en.webp", "/demo/shots/match.en.webp", "/demo/shots/universal.en.webp", "/demo/shots/spotlight.en.webp"]
---

# Where is the clipboard on Mac?

*Updated December 25, 2026*

The clipboard has no app of its own. It works in the background and holds what you copied last. To look at it, open Finder and choose **Edit → Show Clipboard**. On macOS 26 or later, press <kbd>⌘</kbd><kbd>Space</kbd> and then <kbd>⌘</kbd><kbd>4</kbd> to see a list of recent items.

<CcDemo name="finder" lang="en" alt="The Finder Show Clipboard window with the last copied text" />

## Clipboard shortcuts on Mac

| To do this | Press |
|---|---|
| Copy | <kbd>⌘</kbd><kbd>C</kbd> |
| Cut | <kbd>⌘</kbd><kbd>X</kbd> |
| Paste | <kbd>⌘</kbd><kbd>V</kbd> |
| Paste without formatting | <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> in most apps |
| Move a file in Finder | <kbd>⌘</kbd><kbd>C</kbd>, then <kbd>⌥</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Copy part of the screen | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> |
| Copy the whole screen | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>3</kbd> |
| Open clipboard history, macOS 26 or later | <kbd>⌘</kbd><kbd>Space</kbd>, then <kbd>⌘</kbd><kbd>4</kbd> |

## Copy a screenshot straight to the clipboard

<kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> saves a screenshot as a file on your desktop. Add <kbd>⌃</kbd> and it goes to the clipboard instead: press <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd>, select an area, then paste it with <kbd>⌘</kbd><kbd>V</kbd> into a chat, an email or a document.

## Paste without formatting

Text copied from a web page brings its fonts and colors along. <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> pastes only the words, in the style of the place you paste into. In the menu it is **Edit → Paste and Match Style**. A few apps use a different shortcut, so check the Edit menu if nothing happens. [Paste without formatting in Word, Excel and more](/gb/articles/mac-paste-without-formatting.html) lists them.

<CcDemo name="match" lang="en" alt="The same text pasted with Command-V and with Option-Shift-Command-V, and Paste and Match Style in the Edit menu" />

## Clear the clipboard

- **The current item:** copy anything else, and it replaces what was there. To empty it completely, open Terminal and run `pbcopy < /dev/null`.
- **The history on macOS 26 or later:** open **System Settings → Spotlight** and click **Clear Clipboard History**.
- **In a clipboard manager:** delete single items in the app, or choose there how long items are kept.

## Copy on iPhone, paste on Mac

This is called Universal Clipboard. Sign in to the same Apple Account on both devices, turn on Wi-Fi, Bluetooth and Handoff, and keep them close to each other. Copy on one, and paste on the other shortly after. It carries only the latest item, and only for a short time. [What to check when it does not work](/gb/articles/universal-clipboard-not-working.html).

<CcDemo name="universal" lang="en" alt="Universal Clipboard: an address copied on iPhone and pasted on a Mac with Command-V" />

## See more than the last thing you copied

macOS 26 or later keeps up to 7 days of history. [How to view clipboard history on Mac](/gb/articles/how-to-view-clipboard-history-on-mac.html) goes through it step by step. On an older Mac, or if you want to keep things for longer, use a clipboard manager. [CleanClip](/gb/) opens next to your cursor and pastes with a number. We also [compare the main ones](/gb/articles/best-clipboard-managers-mac-2024.html).

<CcDemo name="spotlight" lang="en" alt="Clipboard history in Spotlight on macOS 26, opened with Command-Space and Command-4" />

## FAQ

### Is the clipboard lost when I restart my Mac?

Yes, the current item is gone after a restart. A clipboard manager keeps its history on disk, so it is still there afterwards.

### Copy and paste stopped working. What can I do?

First try another app, to see whether only one is affected. Then open Activity Monitor, search for `pboard`, select it and quit it. macOS starts it again by itself. If that does not help, restart your Mac.

### How many things can the Mac clipboard hold?

One. Each copy replaces the last. The history in Spotlight and clipboard managers keep a list next to it.

---

**Copy everything once. Paste it where you need it.** [Download CleanClip](/gb/download.html)

**Read next**

- [How to view clipboard history on Mac](/gb/articles/how-to-view-clipboard-history-on-mac.html)
- [How to paste without formatting on Mac](/gb/articles/mac-paste-without-formatting.html)
- [Universal Clipboard not working between Mac and iPhone](/gb/articles/universal-clipboard-not-working.html)
