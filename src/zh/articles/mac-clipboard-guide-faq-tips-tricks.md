---
canonicalUrl: 'https://cleanclip.cc/zh/articles/mac-clipboard-guide-faq-tips-tricks'
discuss: false
metaTitle: "Mac 剪贴板在哪里？打开、粘贴和清空的方法"
description: "怎么打开 Mac 剪贴板，怎么粘贴成纯文本，怎么把截图直接复制到剪贴板，怎么和 iPhone 互相粘贴，怎么清空，还有全部快捷键。"
updated: '2026-12-25'
images: ["/demo/shots/finder.zh.webp", "/demo/shots/match.zh.webp", "/demo/shots/universal.zh.webp", "/demo/shots/spotlight.zh.webp"]
---

# Mac 剪贴板在哪里？

*2026 年 12 月 25 日更新*

剪贴板没有单独的 App，它在后台工作，只存最后复制的一条。想看里面是什么，打开访达，选**编辑 → 显示剪贴板**。macOS 26 或更新，按 <kbd>⌘</kbd><kbd>空格</kbd>，再按 <kbd>⌘</kbd><kbd>4</kbd>，能看到最近复制过的一整列。

<CcDemo name="finder" lang="zh" alt="访达的「显示剪贴板」窗口，里面是最后复制的一条" />

## Mac 剪贴板快捷键

| 要做什么 | 按什么 |
|---|---|
| 复制 | <kbd>⌘</kbd><kbd>C</kbd> |
| 剪切 | <kbd>⌘</kbd><kbd>X</kbd> |
| 粘贴 | <kbd>⌘</kbd><kbd>V</kbd> |
| 粘贴成纯文本 | 大多数 App 里是 <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| 在访达里移动文件 | <kbd>⌘</kbd><kbd>C</kbd>，再按 <kbd>⌥</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| 截取一块屏幕到剪贴板 | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> |
| 截取全屏到剪贴板 | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>3</kbd> |
| 打开剪贴板历史，macOS 26 或更新 | <kbd>⌘</kbd><kbd>空格</kbd>，再按 <kbd>⌘</kbd><kbd>4</kbd> |

## 截图直接到剪贴板

<kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> 会把截图存成桌面上的文件。多按一个 <kbd>⌃</kbd>，就进剪贴板：按 <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd>，框选一块，再到聊天、邮件或文稿里按 <kbd>⌘</kbd><kbd>V</kbd>。

## 粘贴时去掉格式

从网页复制的文字会带着字体和颜色。按 <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> 只贴文字，样式跟着要贴的地方走。菜单里叫**编辑 → 粘贴并匹配样式**。少数 App 用别的快捷键，没反应就看看它的编辑菜单。[各个软件的无格式粘贴快捷键](/zh/articles/mac-paste-without-formatting.html)都列在这里。

<CcDemo name="match" lang="zh" alt="同一段字分别用 ⌘V 和 ⌥⇧⌘V 贴出来，以及「编辑」菜单里的「粘贴并匹配样式」" />

## 清空剪贴板

- **当前这一条**：再复制点别的就会盖掉。要彻底清空，打开终端，运行 `pbcopy < /dev/null`。
- **剪贴板历史，macOS 26 或更新**：打开**系统设置 → 聚焦**，点**清除剪贴板历史**。
- **剪贴板工具里的**：在工具里单独删，或者设好保留多久。

## iPhone 上复制，Mac 上粘贴

这叫通用剪贴板。两台设备登录同一个 Apple 账户，打开无线局域网、蓝牙和接力，放得近一点。在一台上复制，马上到另一台上粘贴。它只带最新的一条，过一会儿就失效。不能用的时候，看[剪贴板不同步怎么办](/zh/articles/universal-clipboard-not-working.html)。

<CcDemo name="universal" lang="zh" alt="通用剪贴板：iPhone 上复制的地址，在 Mac 上按 ⌘V 贴出来" />

## 想看更早复制的内容

macOS 26 或更新自带最长 7 天的历史，步骤看[Mac 怎么查看剪贴板历史记录](/zh/articles/how-to-view-clipboard-history-on-mac.html)。系统比较旧，或者想保留更久，就用剪贴板工具。[CleanClip](/zh/) 在光标旁边打开，按数字就贴上。几款常见的我们也做了[比较](/zh/articles/best-clipboard-managers-mac-2024.html)。

<CcDemo name="spotlight" lang="zh" alt="macOS 26 聚焦里的剪贴板历史：按 ⌘ 空格，再按 ⌘ 4" />

## 常见问题

### 重启以后剪贴板还在吗？

不在，当前这一条会清空。剪贴板工具的历史存在磁盘上，重启以后还在。

### 复制粘贴突然没反应怎么办？

先换个 App 试试，看是不是只有一个有问题。再打开活动监视器，搜索 `pboard`，选中它并退出，系统会自动重新启动它。还不行，就重启电脑。

### Mac 剪贴板能存几条？

一条，新复制的会盖掉上一条。聚焦里的历史和剪贴板工具，是在旁边另外存了一份列表。

---

**一次复制好，要用时直接贴。** [下载 CleanClip](/zh/download.html)

**接着看**

- [Mac 怎么查看剪贴板历史记录](/zh/articles/how-to-view-clipboard-history-on-mac.html)
- [Mac 粘贴时怎么去掉格式](/zh/articles/mac-paste-without-formatting.html)
- [Mac 和 iPhone 剪贴板不同步怎么办](/zh/articles/universal-clipboard-not-working.html)
