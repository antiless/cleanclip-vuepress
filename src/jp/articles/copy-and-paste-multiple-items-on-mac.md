---
canonicalUrl: 'https://cleanclip.cc/jp/articles/copy-and-paste-multiple-items-on-mac'
discuss: false
metaTitle: "Macで複数コピーして順番に貼り付ける方法"
description: "Macのクリップボードに入るのは1つだけ。複数の内容をまとめてコピーし、順番に貼り付ける方法を、標準機能とPaste Queueに分けて説明します。"
updated: '2026-12-25'
images: ["/demo/shots/select.ja.webp", "/demo/shots/queue.ja.webp", "/demo/shots/form.ja.webp", "/demo/shots/split.ja.webp", "/demo/shots/merge.ja.webp"]
---

# Macで複数コピーして順番に貼り付ける方法

*2026年12月25日更新*

Macのクリップボードに入るのは**1つだけ**です。次にコピーすると、前の内容は上書きされます。複数の内容を貼り付けるには、3つの方法があります。

- **同じ書類の中にあるとき:** <kbd>⌘</kbd>を押しながらそれぞれを選択し、まとめてコピーします。
- **macOS 26以降:** 1つずつコピーし、あとでSpotlightのクリップボード履歴から取り出します。
- **別々の場所にあり、順番に貼り付けたいとき:** 貼り付けを順番待ちにできるクリップボード管理アプリを使います。先に全部コピーして、<kbd>⌘</kbd><kbd>V</kbd>を1回ずつ押すだけです。

## 複数の範囲を選んで、まとめてコピーする

必要な内容が1つの書類にそろっているときの方法です。テキストエディット、Pages、Wordで使えます。

1. 最初の範囲を選択します。
2. <kbd>⌘</kbd>を押しながら、次の範囲をドラッグします。残りも同じように選びます。
3. <kbd>⌘</kbd><kbd>C</kbd>を押し、使いたい場所で<kbd>⌘</kbd><kbd>V</kbd>を押すと、まとめて入ります。

<CcDemo name="select" lang="ja" alt="⌘キーを押しながら1つの書類で3か所を選び、メールにまとめて貼り付けたところ" />

ファイルも同じです。Finderで<kbd>⌘</kbd>を押しながらクリックすると複数選べて、一度にコピー、ペーストできます。Webページでは、ほとんどの場合この選び方はできません。

## Wordで切り取った内容をためる

Mac版Wordには、内容をためておく「スパイク」という場所があります。選択して<kbd>⌘</kbd><kbd>F3</kbd>を押すと、書類から切り取ってためます。何度でも追加でき、最後に<kbd>⇧</kbd><kbd>⌘</kbd><kbd>F3</kbd>でまとめて貼り付けます。MacBookでは<kbd>fn</kbd>も一緒に押す場合があります。コピーではなく切り取りで、使えるのはWordの中だけです。

## macOS 26のクリップボード履歴を使う

必要なものを続けてコピーし、<kbd>⌘</kbd><kbd>スペース</kbd>、<kbd>⌘</kbd><kbd>4</kbd>の順に押すと一覧が出ます。1つ選んで<kbd>⌘</kbd><kbd>C</kbd>を押し、戻って貼り付けます。次の項目も同じ手順です。

2つか3つなら十分ですが、10個あればSpotlightを10回開くことになります。オンにする方法は[Macでクリップボードの履歴を見る方法](/jp/articles/how-to-view-clipboard-history-on-mac.html)をご覧ください。

## 先に全部コピーして、順番に貼り付ける

この行き来を減らすのがPaste Queueです。[CleanClip](/jp/)では次のように使います。

1. <kbd>⌘</kbd><kbd>'</kbd>でPaste Queueを開きます。
2. どのアプリからでも、必要なものを続けてコピーします。コピーするたびに列に加わります。
3. 貼り付けたい場所で<kbd>⌘</kbd><kbd>V</kbd>を押すと、最初の項目が入ります。もう一度押すと2つ目が入り、その後も順に続きます。

<CcDemo name="queue" lang="ja" alt="CleanClipのペーストキュー：いくつもコピーしてから、⌘Vで順番に貼り付ける" note="画面は近日公開のCleanClip 3.0" />

いくつあっても、コピー元と貼り付け先を1往復するだけです。文字、画像、ファイルに使えます。

## フォームや表に入力する

Paste Queueのオプションで、貼り付けるたびに自動で押すキーを選べます。

- **Tab:** 次の欄へ移動。Webフォームや表の横方向に。
- **Return:** 下へ移動。表の縦方向に。

<CcDemo name="form" lang="ja" alt="フォーム入力：⌘Vを押すたびに1つ貼り付け、次の欄へ進む" note="画面は近日公開のCleanClip 3.0" />

あとは<kbd>⌘</kbd><kbd>V</kbd>を押すだけで、カーソルが自動で進みます。

## 1つの文章を行ごとに分ける

名前、電話番号、住所が3行に並んでいるなら、3回コピーする必要はありません。全部選んで<kbd>⇧</kbd><kbd>⌘</kbd><kbd>C</kbd>を押すと、1行ずつ別の項目になり、[順番に貼り付けられます](/jp/docs/cleanclip/mac/features/pastestack-split.html)。

<CcDemo name="split" lang="ja" alt="複数行のテキストを1行ずつペーストキューに分けたところ" note="画面は近日公開のCleanClip 3.0" />

## 複数の項目を1つにまとめて貼り付ける

逆に、10個の引用を1つの段落やリストにしたいこともあります。CleanClipのウインドウで<kbd>⌘</kbd>を押しながら項目を選び、まとめて貼り付けます。間に入れるのは改行、タブなどから選べます。

<CcDemo name="merge" lang="ja" alt="CleanClipで複数の項目を選び、1つにまとめて貼り付ける" note="画面は近日公開のCleanClip 3.0" />

## どの方法を使うか

| やりたいこと | 使うもの |
|---|---|
| 1つの書類から数か所をコピー | <kbd>⌘</kbd>を押しながら選択 |
| 前にコピーした1つを探す | Spotlight（macOS 26以降） |
| 多くの内容を別のアプリへ移す | Paste Queue |
| フォームや表に入力 | Paste Queue（TabかReturnを自動で） |
| たくさんのコピーを1つの文章に | まとめて貼り付け |

## よくある質問

### Macで2つ同時にコピーできますか？

標準ではできません。クリップボードに入るのは1つで、2つ目をコピーすると1つ目は消えます。同じ書類の中なら<kbd>⌘</kbd>を押しながら2か所を選べます。別々の場所にあるものは、クリップボード履歴があれば両方残ります。

### Macにペーストスタックはありますか？

macOSにはありません。一部のクリップボード管理アプリに、Paste StackやPaste Queueという名前で付いています。CleanClipでは、先にコピーしたものから貼り付けます。

### 1つのショートカットで続けて貼り付けるには？

Paste Queueを開いて内容をコピーし、<kbd>⌘</kbd><kbd>V</kbd>を項目の数だけ押します。1回で全部貼り付けたいときは、先に1つにまとめます。

### 古いMacでも使えますか？

<kbd>⌘</kbd>を押しながらの選択は、どのMacでも使えます。Spotlightの履歴にはmacOS 26が必要です。[CleanClip](/jp/download.html)はmacOS 12以降に対応し、無料で試せます。

---

**まとめてコピー。使うときに、すぐ貼り付け。** [CleanClipをダウンロード](/jp/download.html)

**あわせて読む**

- [Macでクリップボードの履歴を見る方法](/jp/articles/how-to-view-clipboard-history-on-mac.html)
- [Macで書式なしで貼り付ける方法](/jp/articles/mac-paste-without-formatting.html)
- [Macのクリップボード管理アプリはどれがいい？](/jp/articles/best-clipboard-managers-mac-2024.html)
