---
canonicalUrl: 'https://cleanclip.cc/zh/articles/iphone-clipboard-history'
discuss: false
metaTitle: "iPhone 剪贴板历史记录在哪？怎么查看、保留和清除"
description: "iPhone 没有自带的剪贴板历史。这里讲怎么看最后复制的内容、以前的能不能找回，以及怎么从现在开始把复制过的都留下来。"
updated: '2026-12-25'
images: ["/demo/shots/iphpaste.zh.webp", "/demo/shots/addkb.zh.webp", "/demo/shots/keyboard.zh.webp", "/demo/shots/share.zh.webp"]
---

# iPhone 怎么看剪贴板历史

*2026 年 12 月 25 日更新*

**iPhone 没有剪贴板历史。** iOS 只记得最后复制的那一条，也没有地方能列出更早的。能做的有两件事：

- **看最后复制的内容**：在任意输入框里长按，点**粘贴**。
- **从现在开始保留历史**：用一个能保存复制内容的 App，再从键盘里点出来用。

## 看看剪贴板里现在是什么

1. 打开备忘录，新建一条。
2. 在空白处长按。
3. 点**粘贴**，出来的就是剪贴板里的全部内容。

<CcDemo name="iphpaste" lang="zh" alt="在 iPhone 备忘录的空白处长按，点「粘贴」，看剪贴板里有什么" />

如果没有「粘贴」，说明剪贴板是空的，或者里面的东西这个输入框放不了，比如在只能打字的地方贴图片。

## 以前复制的还能找回来吗？

从剪贴板里找不回来。每次复制都会盖掉上一条，任何 App 都读不到安装以前被盖掉的内容。可以去原来的地方找：那条消息、Safari 的历史记录、备忘录的「最近删除」。如果是剪切后没来得及贴，马上摇一摇 iPhone，点「撤销」。

## 在 iPhone 上保留剪贴板历史

[CleanClip](/zh/) 会保存复制过的内容，放进键盘里，在任何 App 都能用。

1. 在 iPhone 上装好 [CleanClip](https://ios.cleanclip.cc/)。
2. 打开**设置 → 通用 → 键盘 → 键盘 → 添加新键盘**，选 CleanClip。
3. 在同一个列表里点 CleanClip，打开**允许完全访问**，键盘才能读到历史。
4. 打字时长按地球键，选 CleanClip，点哪条就输入哪条。

<CcDemo name="addkb" lang="zh" alt="iPhone 设置里给 CleanClip 键盘打开「允许完全访问」" />



<CcDemo name="keyboard" lang="zh" alt="在 iPhone 的 CleanClip 键盘里点一条，直接输入" note="画面是即将推出的 CleanClip 3.0" />

## 哪些内容能存下来

iPhone 上的 App 不能在后台盯着剪贴板，所有剪贴板 App 都一样，不只是我们。下面几种情况才会存下来：

- 复制后打开了 App，或者切到了它的键盘。
- 从共享菜单存：点「共享」，选 CleanClip。链接、照片和长文字，这样存最稳。
- 在 Mac 上复制的，并且打开了 iCloud 同步。Mac 会自动保存每一条。

<CcDemo name="share" lang="zh" alt="从 iPhone 的共享菜单存进 CleanClip" note="画面是即将推出的 CleanClip 3.0" />

如果连着复制了三条都没打开过 App，只能存下最后一条。

## 在 iPhone 上用 Mac 复制的内容

两边都装 CleanClip 并打开 iCloud 同步，iPhone 键盘里就能看到 Mac 上复制过的内容，两台不用靠在一起。如果只要最新的一条，苹果自带的通用剪贴板就够了，免费。[它不能用的时候，看这几项](/zh/articles/universal-clipboard-not-working.html)。

## 清除 iPhone 剪贴板

系统没有清除按钮。随便复制一个词，就会盖掉原来的内容。想一键清除，可以在「快捷指令」里新建一个，用**拷贝至剪贴板**这个操作，文本填一个空格。

已经存进 App 的历史，要到那个 App 里删。

## 常见问题

### iPhone 的剪贴板在哪里？

它没有 App，也没有图标，一直在后台，粘贴时才看得到内容。

### 快捷指令能看剪贴板历史吗？

不能。**获取剪贴板**只能读当前这一条。可以做一个快捷指令，每运行一次就把它追加到备忘录，但它不会自己记录。

### 键盘能直接输入图片吗？

在 CleanClip 键盘里点图片，会先放进剪贴板，再长按输入框点「粘贴」。iOS 不让键盘直接插入图片。

### 允许完全访问安全吗？

打开后，键盘能读共享的数据，也能联网，所以只给信得过的 App 打开。CleanClip 要靠它显示历史，历史保存在你的设备和你自己的 iCloud 里。

### iPad 有剪贴板历史吗？

没有，和 iPhone 一样只有一条，没有列表。上面的办法在 iPad 上也能用。

---

**一次复制好，要用时直接贴。** [下载 CleanClip](https://ios.cleanclip.cc/)

**接着看**

- [Mac 和 iPhone 剪贴板不同步怎么办](/zh/articles/universal-clipboard-not-working.html)
- [Mac 怎么查看剪贴板历史记录](/zh/articles/how-to-view-clipboard-history-on-mac.html)
- [Mac 剪贴板工具哪个好？](/zh/articles/best-clipboard-managers-mac-2024.html)
