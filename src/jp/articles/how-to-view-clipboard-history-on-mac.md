---
canonicalUrl: 'https://cleanclip.cc/jp/articles/how-to-view-clipboard-history-on-mac'
discuss: false
metaTitle: "Macでクリップボードの履歴を見る方法とショートカット"
description: "macOS 26以降なら、Command＋スペースのあとCommand＋4でコピー履歴を表示できます。古いMacでの確認方法、オンにする手順、削除、保存期間も説明します。"
updated: '2026-12-25'
images: ["/demo/shots/spotlight.ja.webp", "/demo/shots/finder.ja.webp", "/demo/shots/open.ja.webp"]
---

# Macでクリップボードの履歴を見る方法

*2026年12月25日更新*

**macOS 26 Tahoe以降**では、<kbd>⌘</kbd><kbd>スペース</kbd>でSpotlightを開き、続けて<kbd>⌘</kbd><kbd>4</kbd>を押します。初回は履歴を使うかどうかを聞かれるので「許可」をクリックしてください。その後コピーしたものが、最長7日間ここに並びます。

<CcDemo name="spotlight" lang="ja" alt="macOS 26のSpotlightに表示したクリップボード履歴（⌘ スペース、続けて⌘ 4）" />

**macOS 15以前**には、履歴の機能がありません。見られるのは最後にコピーした1つだけで、Finderの**編集 → クリップボードを表示**で確認します。それより前のものを見るには、クリップボード管理アプリが必要です。

<CcDemo name="finder" lang="ja" alt="Finderの「クリップボードを表示」で最後にコピーした内容を見たところ" />

## クリップボード履歴のショートカット

| やりたいこと | キー |
|---|---|
| 履歴を開く（macOS 26以降） | <kbd>⌘</kbd><kbd>スペース</kbd>のあと<kbd>⌘</kbd><kbd>4</kbd> |
| 選んだ項目をもう一度コピー | <kbd>⌘</kbd><kbd>C</kbd> |
| 貼り付け | <kbd>⌘</kbd><kbd>V</kbd> |
| 書式なしで貼り付け | <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>（多くのアプリ） |
| CleanClipで最近のコピーを開く（macOS 12以降） | <kbd>⌘</kbd><kbd>;</kbd> |

Windowsの<kbd>Windows</kbd><kbd>V</kbd>にあたるのは、Macでは<kbd>⌘</kbd><kbd>スペース</kbd>に続けて<kbd>⌘</kbd><kbd>4</kbd>です。1回で開くショートカットは、macOSにはありません。

## Spotlightでコピー履歴を見る

1. <kbd>⌘</kbd><kbd>スペース</kbd>でSpotlightを開きます。
2. <kbd>⌘</kbd><kbd>4</kbd>を押します。検索欄にポインタを合わせ、右側のクリップボードのボタンをクリックしても同じです。
3. 確認が出たら「許可」をクリックします。
4. 文字を入力して検索するか、一覧をスクロールします。
5. 項目を選んで<kbd>⌘</kbd><kbd>C</kbd>を押すか、右のコピーボタンをクリックします。使いたい場所に戻り、<kbd>⌘</kbd><kbd>V</kbd>で貼り付けます。

## 保存期間を変える、オフにする

**システム設定 → Spotlight**の**クリップボードからの結果**で変更できます。期間は30分、8時間、7日間から選べ、オフにもできます。履歴の消去も同じ場所で行えます。

## 前にコピーした内容は復元できますか？

その時点で履歴が記録されていれば、取り出せます。履歴をオンにする前は、macOSが覚えているのは1つだけで、新しくコピーすると上書きされます。どのアプリでも、インストール前にコピーした内容は復元できません。早めにオンにしておくと安心です。

## Spotlightで足りる場合、足りない場合

| | Spotlight | CleanClipなどの管理アプリ |
|---|---|---|
| 必要な環境 | macOS 26以降 | macOS 12以降 |
| 保存期間 | 最長7日間 | 自分で決められる |
| 開く場所 | 画面の中央 | カーソルのそば |
| 貼り付け方 | コピーして、戻って、貼り付け | 数字を押すだけ |
| [いくつも続けて貼る](/jp/articles/copy-and-paste-multiple-items-on-mac.html) | 1つずつ | まとめてコピーして、<kbd>⌘</kbd><kbd>V</kbd>を続けて押す |
| よく使うもの | 残しておけない | リストにまとめ、名前を付けられる |
| iPhoneとiPad | 使えない | 自分のiCloudで同じ履歴を使える |

<CcDemo name="open" lang="ja" alt="CleanClipがカーソルの横に開き、数字キーで貼り付ける" note="画面は近日公開のCleanClip 3.0" />

たまに探すだけなら、Spotlightで十分です。住所、定型の返信、コード、画像などを毎日使うなら、管理アプリのほうがウインドウの行き来がずっと減ります。[CleanClip](/jp/)は無料で試せます。ほかのアプリとの違いは[Macのクリップボード管理アプリ比較](/jp/articles/best-clipboard-managers-mac-2024.html)をご覧ください。

## よくある質問

### 1つのショートカットで履歴を開けますか？

Spotlightでは必ず2段階になります。管理アプリなら1回で開けます。CleanClipでは<kbd>⌘</kbd><kbd>;</kbd>で、設定で変更できます。

### 履歴に何も表示されません

オフになっているか、保存期間が過ぎた可能性があります。**システム設定 → Spotlight**の**クリップボードからの結果**を確認してください。オンにする前にコピーしたものは表示されません。

### パスワードも残りますか？

パスワード管理アプリは、コピーしたパスワードに「隠す」印を付けて、ほかのアプリに記録させないようにできます。メモやWebページからコピーしたパスワードは普通の文字と区別できないので、一覧から削除するか、履歴を消去してください。

### iPhoneでもコピー履歴を見られますか？

iOSに履歴の一覧はありません。アプリを開くか、そのキーボードを使えば、コピーした内容を残せます。[CleanClip](/jp/download.html)でiCloud同期をオンにすると、MacでコピーしたものをiPhoneのキーボードから入力できます。詳しくは[iPhoneのクリップボード履歴](/jp/articles/iphone-clipboard-history.html)へ。

---

**まとめてコピー。使うときに、すぐ貼り付け。** [CleanClipをダウンロード](/jp/download.html)

**あわせて読む**

- [Macで複数コピーして順番に貼り付ける方法](/jp/articles/copy-and-paste-multiple-items-on-mac.html)
- [iPhoneでクリップボードの履歴を見る方法](/jp/articles/iphone-clipboard-history.html)
- [Macのクリップボード管理アプリはどれがいい？](/jp/articles/best-clipboard-managers-mac-2024.html)
