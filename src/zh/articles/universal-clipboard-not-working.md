---
canonicalUrl: 'https://cleanclip.cc/zh/articles/universal-clipboard-not-working'
discuss: false
metaTitle: "Mac 和 iPhone 剪贴板不同步？通用剪贴板失效的解决办法"
description: "iPhone 上复制了，Mac 上却贴不出来？按顺序检查这几项设置，再看看通用剪贴板做不到什么，可以换什么办法。"
updated: '2026-12-25'
images: ["/demo/shots/universal.zh.webp", "/demo/shots/handoff.zh.webp", "/demo/shots/keyboard.zh.webp"]
---

# Mac 和 iPhone 剪贴板不同步怎么办

*2026 年 12 月 25 日更新*

在一台设备上复制，到另一台上粘贴，这个功能叫「通用剪贴板」。不能用时，多半是下面四项里有一项没满足。**两台设备都要检查**：

<CcCheck><ul><li><span>登录的是<b>同一个 Apple 账户</b>。</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>无线局域网和蓝牙</b>都打开了。</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>接力</b>打开了。</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span>两台相距在 <b>10 米以内</b>。</span><div><label><input type="checkbox">Mac ↔ iPhone</label></div></li></ul><p>四项都没问题，就把两台都重启，再复制一小段文字试试。</p></CcCheck>

<CcDemo name="universal" lang="zh" alt="通用剪贴板：iPhone 上复制的地址，在 Mac 上按 ⌘V 贴出来" />

## 打开「接力」

通用剪贴板没有单独的开关，它靠「接力」工作。

**Mac（macOS 13 或更新）**：打开**系统设置 → 通用 → 隔空投送与连续互通**（有的版本叫**隔空投送与接力**），打开**允许在这台 Mac 和 iCloud 设备之间使用“接力”**。

**iPhone 或 iPad**：打开**设置 → 通用 → 隔空播放与连续互通**（或**隔空播放与接力**），打开**接力**。

<CcDemo name="handoff" lang="zh" alt="Mac 的系统设置和 iPhone 的设置里都打开了「接力」" />

如果本来就开着，两台都先关掉，等几秒再打开。

## 还不行，按顺序往下查

1. **两台都解锁**，屏幕亮着。
2. **重新复制，马上粘贴。** 复制的内容在另一台上只保留一小会儿，任何一台又复制了别的，它就被换掉了。
3. **先用一小段文字试。** 文字能过去、大文件不行，说明连接没问题，文件改用隔空投送。
4. **看 iPhone 的粘贴权限。** 如果点过「不允许粘贴」，到**设置**里找到要粘贴的那个 App，看**从其他 App 粘贴**。
5. **两台都重启。**
6. **两台都更新系统。**
7. **公司或学校配的设备**，问问管理员是不是关掉了接力。

## 是通用剪贴板的问题，还是复制粘贴本身坏了？

在 Mac 的同一个 App 里复制粘贴一次。也不行的话，打开「活动监视器」，搜索 `pboard`，选中后退出，系统会自动重新打开它。更多办法看 [Mac 剪贴板使用指南](/zh/articles/mac-clipboard-guide-faq-tips-tricks.html)。

## 通用剪贴板做不到的事

就算一切正常，它也只适合马上贴一次：

- 只能传最新的一条，没有列表可以往回翻。
- 过一会儿就没了。
- 两台设备必须在附近。

早上在 Mac 上复制，下午想在 iPhone 上用，它帮不上忙，要靠能同步的剪贴板历史。

## 让 Mac 和 iPhone 用同一份剪贴板历史

[CleanClip](/zh/) 会保存复制过的内容，通过你自己的 iCloud 同步。两台设备不用靠在一起，也不用同时开着。

1. 在 Mac 和 iPhone 上都装好 [CleanClip](/zh/download.html) ([iPhone](https://ios.cleanclip.cc/))。
2. 两台登录同一个 Apple 账户，在 CleanClip 的设置里都打开 iCloud 同步。
3. 在 iPhone 上添加 CleanClip 键盘，并允许完全访问。

之后 Mac 上复制的内容会出现在 iPhone 的键盘里，点一下就输入。反过来，在 iPhone 上复制后，要打开一次 CleanClip 或它的键盘，因为 iOS 不让 App 在后台读剪贴板。

<CcDemo name="keyboard" lang="zh" alt="iPhone 上的 CleanClip 键盘，点一下就输入复制过的内容" note="画面是即将推出的 CleanClip 3.0" />

| | 通用剪贴板 | CleanClip 同步的历史 |
|---|---|---|
| 能用哪些 | 最新的一条 | 复制过的历史 |
| 保留多久 | 一小会儿 | 自己定 |
| 要不要在附近 | 要，10 米以内 | 不用 |
| 快慢 | 马上 | 看 iCloud 同步的速度 |
| 价格 | 系统自带，免费 | 可以免费试用 |

两个可以一起用：刚复制的用通用剪贴板，其余的到历史里找。

## 常见问题

### 两台设备要连同一个 Wi-Fi 吗？

苹果的要求是打开无线局域网和蓝牙，并且两台靠近，没有写必须连同一个网络。

### 通用剪贴板能保留多久？

苹果只说会保留片刻，或者直到任何一台又复制了别的。复制后尽快粘贴。

### 怎么关掉通用剪贴板？

在不想参与的那台设备上关掉「接力」。其他 App 的接力也会一起停用。

### 为什么只有一个方向能用？

多半是其中一台没开接力或蓝牙，或者 iPhone 上那个 App 不允许粘贴。两台都要查，不要只看粘贴的那台。

### 能和 Windows 或安卓一起用吗？

不能。通用剪贴板只在苹果设备之间有效。

---

**一次复制好，要用时直接贴。** [下载 CleanClip](/zh/download.html)

**接着看**

- [iPhone 怎么看剪贴板历史](/zh/articles/iphone-clipboard-history.html)
- [Mac 怎么查看剪贴板历史记录](/zh/articles/how-to-view-clipboard-history-on-mac.html)
- [Mac 剪贴板在哪里？](/zh/articles/mac-clipboard-guide-faq-tips-tricks.html)
