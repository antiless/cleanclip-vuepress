---
canonicalUrl: 'https://cleanclip.cc/jp/articles/mac-clipboard-guide-faq-tips-tricks'
discuss: false
metaTitle: "Macのクリップボードはどこ？開き方、貼り付け、削除の方法"
description: "Macのクリップボードの場所と開き方、書式なしで貼り付ける方法、スクリーンショットを直接コピーする方法、iPhoneとの共有、削除の手順とショートカット一覧。"
updated: '2026-12-25'
images: ["/demo/shots/finder.ja.webp", "/demo/shots/match.ja.webp", "/demo/shots/universal.ja.webp", "/demo/shots/spotlight.ja.webp"]
---

# Macのクリップボードはどこにありますか？

*2026年12月25日更新*

クリップボードに専用のアプリはありません。裏側で動いていて、最後にコピーした1つだけを覚えています。中身を見るには、Finderで**編集 → クリップボードを表示**を選びます。macOS 26以降なら、<kbd>⌘</kbd><kbd>スペース</kbd>に続けて<kbd>⌘</kbd><kbd>4</kbd>を押すと、最近コピーしたものが一覧で表示されます。

<CcDemo name="finder" lang="ja" alt="Finderの「クリップボードを表示」で最後にコピーした内容を見たところ" />

## クリップボードのショートカット一覧

| したいこと | 押すキー |
|---|---|
| コピー | <kbd>⌘</kbd><kbd>C</kbd> |
| カット | <kbd>⌘</kbd><kbd>X</kbd> |
| ペースト | <kbd>⌘</kbd><kbd>V</kbd> |
| 書式なしで貼り付け | 多くのアプリで<kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Finderでファイルを移動 | <kbd>⌘</kbd><kbd>C</kbd>のあと<kbd>⌥</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| 画面の一部をクリップボードへ | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> |
| 画面全体をクリップボードへ | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>3</kbd> |
| 履歴を開く（macOS 26以降） | <kbd>⌘</kbd><kbd>スペース</kbd>のあと<kbd>⌘</kbd><kbd>4</kbd> |

## スクリーンショットを直接クリップボードにコピーする

<kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd>で撮ると、デスクトップにファイルとして保存されます。<kbd>⌃</kbd>を加えればクリップボードに入ります。<kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd>を押して範囲を選び、チャットやメール、書類に<kbd>⌘</kbd><kbd>V</kbd>で貼り付けてください。

## 書式なしで貼り付ける

Webからコピーした文章には、フォントや色も付いてきます。<kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>なら文字だけが、貼り付け先のスタイルで入ります。メニューでは**編集 → ペーストしてスタイルを合わせる**です。別のキーを使うアプリもあるので、動かないときは「編集」メニューを確認してください。WordやExcelなど、[アプリごとのショートカット](/jp/articles/mac-paste-without-formatting.html)もまとめています。

<CcDemo name="match" lang="ja" alt="同じ文字を⌘Vと⌥⇧⌘Vで貼り付けた違いと、「編集」メニューの「ペーストしてスタイルを合わせる」" />

## クリップボードを削除する

- **今入っている1つ**：別のものをコピーすると置き換わります。完全に空にするには、ターミナルで`pbcopy < /dev/null`を実行します。
- **履歴（macOS 26以降）**：**システム設定 → Spotlight**の**クリップボードからの結果**から消去します。
- **管理アプリの履歴**：アプリの中で1つずつ削除するか、保存期間を決めておきます。

## iPhoneでコピーして、Macで貼り付ける

「ユニバーサルクリップボード」という機能です。両方のデバイスで同じApple Accountにサインインし、Wi-Fi、Bluetooth、Handoffをオンにして、近くに置きます。片方でコピーしたら、すぐにもう片方で貼り付けてください。渡せるのは最新の1つだけで、しばらくすると使えなくなります。うまくいかないときは[共有できないときの対処法](/jp/articles/universal-clipboard-not-working.html)へ。

<CcDemo name="universal" lang="ja" alt="ユニバーサルクリップボード：iPhoneでコピーした住所をMacで⌘Vで貼り付ける" />

## もっと前にコピーしたものを見る

macOS 26以降には、最長7日間の履歴があります。手順は[Macでクリップボードの履歴を見る方法](/jp/articles/how-to-view-clipboard-history-on-mac.html)で説明しています。古いMacの場合や、もっと長く残したい場合は管理アプリを使います。[CleanClip](/jp/)はカーソルのそばに開き、数字を押すだけで貼り付けられます。[主なアプリの比較](/jp/articles/best-clipboard-managers-mac-2024.html)もご覧ください。

<CcDemo name="spotlight" lang="ja" alt="macOS 26のSpotlightに表示したクリップボード履歴（⌘ スペース、続けて⌘ 4）" />

## よくある質問

### 再起動するとクリップボードは消えますか？

はい、入っていた1つは消えます。管理アプリの履歴はディスクに保存されるので、再起動しても残ります。

### コピー＆ペーストが急にできなくなりました

まず別のアプリで試し、1つのアプリだけの問題かを確認します。次にアクティビティモニタで`pboard`を検索し、選んで終了してください。macOSが自動で起動し直します。それでも直らなければ、Macを再起動します。

### クリップボードには何個入りますか？

1つです。コピーするたびに置き換わります。Spotlightの履歴や管理アプリは、それとは別に一覧を保存しています。

---

**まとめてコピー。使うときに、すぐ貼り付け。** [CleanClipをダウンロード](/jp/download.html)

**あわせて読む**

- [Macでクリップボードの履歴を見る方法](/jp/articles/how-to-view-clipboard-history-on-mac.html)
- [Macで書式なしで貼り付ける方法](/jp/articles/mac-paste-without-formatting.html)
- [MacとiPhoneでクリップボードが共有できないとき](/jp/articles/universal-clipboard-not-working.html)
