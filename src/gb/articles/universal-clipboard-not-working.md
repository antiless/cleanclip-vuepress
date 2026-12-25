---
canonicalUrl: 'https://cleanclip.cc/gb/articles/universal-clipboard-not-working'
discuss: false
metaTitle: "Universal Clipboard Not Working on Mac or iPhone? Fix It"
description: "Copied on your iPhone but nothing pastes on your Mac? Check these settings in order, see what Universal Clipboard cannot do, and what to use instead."
updated: '2026-12-25'
images: ["/demo/shots/universal.en.webp", "/demo/shots/handoff.en.webp", "/demo/shots/keyboard.en.webp"]
---

# Universal Clipboard not working between Mac and iPhone

*Updated December 25, 2026*

Copy on one device, paste on the other: that is Universal Clipboard. When it stops working, it is usually one of these four things. Check them **on both devices**:

<CcCheck><ul><li><span>Both are signed in to the <b>same Apple Account</b>.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>Wi-Fi and Bluetooth</b> are both on.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>Handoff</b> is on.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span>They are within <b>10 meters (30 feet)</b> of each other.</span><div><label><input type="checkbox">Mac ↔ iPhone</label></div></li></ul><p>If all four are right, restart both devices and try again with a short piece of text.</p></CcCheck>

<CcDemo name="universal" lang="en" alt="Universal Clipboard: an address copied on iPhone and pasted on a Mac with Command-V" />

## Turn on Handoff

Universal Clipboard has no switch of its own. It depends on Handoff.

**On Mac (macOS 13 or later):** open **System Settings → General → AirDrop & Continuity** (on some versions **AirDrop & Handoff**) and turn on **Allow Handoff between this Mac and your iCloud devices**.

**On iPhone or iPad:** open **Settings → General → AirPlay & Continuity** (or **AirPlay & Handoff**) and turn on **Handoff**.

<CcDemo name="handoff" lang="en" alt="Handoff turned on in Mac System Settings and in iPhone Settings" />

If it is already on, turn it off on both devices, wait a few seconds, and turn it on again.

## Go through the rest in order

1. **Unlock both devices** and keep the screens on.
2. **Copy again, then paste right away.** A copied item stays available only briefly on the other device, and copying anything else on either one replaces it.
3. **Try plain text first.** If a word works but a large file does not, the connection is fine. Send the file with AirDrop.
4. **Check the paste permission on iPhone.** If you once tapped Don’t Allow, open **Settings**, choose the app you are pasting into, and look at **Paste from Other Apps**.
5. **Restart both devices.**
6. **Install system updates** on both.
7. **On a work or school device,** ask whether Handoff has been turned off by the administrator.

## Is it Universal Clipboard, or copy and paste itself?

Copy and paste within one app on the Mac. If that fails too, open Activity Monitor, search for `pboard`, select it and quit it. macOS starts it again by itself. There is more in [our clipboard guide](/gb/articles/mac-clipboard-guide-faq-tips-tricks.html).

## What Universal Clipboard cannot do

Even when everything works, it is made for one quick paste:

- It carries only the latest item. There is no list to go back to.
- The item is gone after a short while.
- Both devices have to be nearby.

If you copy on the Mac in the morning and need it on your iPhone in the afternoon, it cannot help. A synced clipboard history can.

## Keep one clipboard history on Mac and iPhone

[CleanClip](/gb/) keeps what you copy and syncs it through your own iCloud, so the devices do not have to be close to each other or switched on together.

1. Install [CleanClip](/gb/download.html) ([iPhone](https://ios.cleanclip.cc/)) on the Mac and the iPhone.
2. Sign in to the same Apple Account on both, and turn on iCloud sync in CleanClip’s settings on each.
3. On the iPhone, add the CleanClip keyboard and allow full access.

What you copy on the Mac then shows up in the keyboard on your iPhone, and you tap to insert it. In the other direction, open CleanClip or its keyboard once after copying on the iPhone, because iOS does not let apps read the clipboard in the background.

<CcDemo name="keyboard" lang="en" alt="The CleanClip keyboard on iPhone with clipboard history" note="Shown: CleanClip 3.0, coming soon" />

| | Universal Clipboard | Synced history in CleanClip |
|---|---|---|
| Items | The latest one | Your history |
| Available for | A short time | As long as you choose |
| Devices nearby | Yes, within 10 meters | No |
| Speed | Right away | As fast as iCloud syncs |
| Price | Free with the system | Free to try |

They work side by side. Use Universal Clipboard for what you copied a second ago, and the history for everything else.

## FAQ

### Do both devices need to be on the same Wi-Fi network?

Apple asks for Wi-Fi and Bluetooth to be on and for the devices to be near each other. It does not list the same network as a requirement.

### How long does Universal Clipboard keep an item?

Apple only says briefly, or until you copy something else on either device. Paste soon after copying.

### How do I turn off Universal Clipboard?

Turn off Handoff on the device you want to leave out. This also stops Handoff for other apps.

### Why does it work only one way?

Usually Handoff or Bluetooth is off on one device, or an app on the iPhone is not allowed to paste. Check both devices, not only the one you paste on.

### Does it work with Windows or Android?

No. Universal Clipboard works between Apple devices only.

---

**Copy everything once. Paste it where you need it.** [Download CleanClip](/gb/download.html)

**Read next**

- [How to see clipboard history on iPhone](/gb/articles/iphone-clipboard-history.html)
- [How to view clipboard history on Mac](/gb/articles/how-to-view-clipboard-history-on-mac.html)
- [Where is the clipboard on Mac?](/gb/articles/mac-clipboard-guide-faq-tips-tricks.html)
