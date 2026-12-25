---
canonicalUrl: 'https://cleanclip.cc/zh/articles/mac-paste-without-formatting'
discuss: false
metaTitle: "Mac 无格式粘贴快捷键：Word、Excel、邮件里怎么去掉格式"
description: "Mac 上按 Option-Shift-Command-V 就能去掉格式粘贴。Word、Excel、Google 文档的按键不一样，这里都列好了，还有怎么设成默认。"
updated: '2026-12-25'
images: ["/demo/shots/match.zh.webp", "/demo/shots/appkeys.zh.webp", "/demo/shots/plain.zh.webp"]
---

# Mac 粘贴时怎么去掉格式

*2026 年 12 月 25 日更新*

不按 <kbd>⌘</kbd><kbd>V</kbd>，改按 <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>。这样只贴文字，字体、大小和颜色跟着周围的内容走。菜单里是**编辑 → 粘贴并匹配样式**。

<CcDemo name="match" lang="zh" alt="同一段字分别用 ⌘V 和 ⌥⇧⌘V 贴出来，以及「编辑」菜单里的「粘贴并匹配样式」" />

Word、Excel 和 Google 文档用的是自己的快捷键。

## 各个软件的快捷键

| 软件 | 无格式粘贴 |
|---|---|
| 邮件、备忘录、Pages、Keynote、文本编辑 | <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Word | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Excel | <kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd>，再选「数值」或「文本」 |
| Google 文档 | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| 其他软件 | 看「编辑」菜单 |

按了没反应，就打开「编辑」菜单找。各家叫法不同：粘贴并匹配样式、粘贴为纯文本、选择性粘贴。如果是灰色的，说明剪贴板里没有文字。

## 在这里试一下

<CcPaste><div class="tp" data-tp hidden><div class="tp-a"><p class="tp-s"><b style="font-size:27px;font-weight:700;color:#C4266B">周五前七折</b></p><button type="button" class="tp-c"><span>复制</span><i>已复制</i></button></div><div><div class="tp-e" contenteditable="true" role="textbox" aria-multiline="true" aria-label="点这里，粘贴试试" data-ph="点这里，粘贴试试" spellcheck="false"></div><div class="tp-r"><button type="button" data-m="rich" aria-label="带格式粘贴"><span class="ks"><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="plain" aria-label="只贴文字"><span class="ks"><kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="x">清空</button></div></div></div></CcPaste>

## 在 Word 里只粘贴文本

按 <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>。旧版没有这个快捷键的话，先照常粘贴，再点文字旁边出现的小按钮，选**只保留文本**。也可以按 <kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd> 打开**选择性粘贴**，选**无格式文本**。

## 在 Excel 里只粘贴数值

<kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd> 会打开**选择性粘贴**。选**数值**，就只贴结果，不带公式、颜色和边框。如果是从网页复制的文字，这里会显示**文本**。

## 设成默认就是无格式粘贴

macOS 可以给菜单命令换快捷键，让 <kbd>⌘</kbd><kbd>V</kbd> 每次都匹配样式。

1. 打开**系统设置 → 键盘 → 键盘快捷键**，选**App 快捷键**。
2. 点 **+**，选一个 App，或者选**所有应用程序**。
3. **菜单标题**填 `粘贴并匹配样式`，要和菜单里一字不差。英文界面的软件填 `Paste and Match Style`。
4. 点快捷键一栏，按 <kbd>⌘</kbd><kbd>V</kbd>，再点「完成」。

<CcDemo name="appkeys" lang="zh" alt="系统设置的「App 快捷键」：把「粘贴并匹配样式」设成 ⌘V" />

它只对菜单里有这个命令的软件有效，Word 和 Excel 不算在内。有些软件改了以后，<kbd>⌘</kbd><kbd>V</kbd> 会贴不了图片，建议先拿一个软件试。想恢复，在同一个列表里选中它，点 **−**。

## 粘贴前先去掉格式

软件里没有这个命令时，可以先把格式去掉：复制后打开「终端」，运行 `pbpaste | pbcopy`。剪贴板里就只剩文字，到哪里按 <kbd>⌘</kbd><kbd>V</kbd> 都没有格式。

## 在任何软件里都贴成纯文本

一天要做很多次的话，用剪贴板工具更省事，到哪里都是同一个按键。在 [CleanClip](/zh/) 里：

- **贴这一次**：按 <kbd>⌘</kbd><kbd>;</kbd> 打开最近复制的内容，选中一条，按 <kbd>⇧</kbd><kbd>↩</kbd>。
- **每次都这样**：在**设置 → 粘贴格式**里打开纯文本。之后从 CleanClip 贴出来的都不带格式。

<CcDemo name="plain" lang="zh" alt="从 CleanClip 里把一条贴成纯文本" note="画面是即将推出的 CleanClip 3.0" />

历史里的原件不变，以后想带着字体和颜色贴也可以。

## 常见问题

### Mac 粘贴为纯文本的快捷键是什么？

苹果自带的软件和很多其他软件是 <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>；Word 和 Google 文档是 <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>。

### Mac 上有 Ctrl + Shift + V 吗？

对应的是 <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>，在 Word 和 Google 文档里可以用。没反应的地方，再加上 <kbd>⌥</kbd>。

### 为什么贴出来样子还是不对？

「粘贴并匹配样式」会跟着光标周围的文字走。那一行是粗体，贴进去也是粗体。换行和空格属于文字本身，也会留着。

### 链接会保留吗？

不会。带链接的字会变成普通文字，网址就没了。需要网址就单独复制链接。

### iPhone 上怎么无格式粘贴？

有些 App 里长按后可以选**粘贴并匹配样式**。没有的话，先贴到只能放纯文字的地方，再从那里复制一次。

---

**一次复制好，要用时直接贴。** [下载 CleanClip](/zh/download.html)

**接着看**

- [Mac 剪贴板在哪里？](/zh/articles/mac-clipboard-guide-faq-tips-tricks.html)
- [Mac 怎么一次复制多条，再按顺序粘贴](/zh/articles/copy-and-paste-multiple-items-on-mac.html)
- [Mac 怎么查看剪贴板历史记录](/zh/articles/how-to-view-clipboard-history-on-mac.html)
