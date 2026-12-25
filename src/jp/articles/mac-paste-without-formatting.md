---
canonicalUrl: 'https://cleanclip.cc/jp/articles/mac-paste-without-formatting'
discuss: false
metaTitle: "Macで書式なしで貼り付けるショートカット（Word・Excel・メール）"
description: "Macで書式なしで貼り付けるには、Option＋Shift＋Command＋V。WordやExcel、Googleドキュメントでの違いと、いつも書式なしにする設定も説明します。"
updated: '2026-12-25'
images: ["/demo/shots/match.ja.webp", "/demo/shots/appkeys.ja.webp", "/demo/shots/plain.ja.webp"]
---

# Macで書式なしで貼り付ける方法

*2026年12月25日更新*

<kbd>⌘</kbd><kbd>V</kbd>の代わりに<kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>を押します。文字だけが入り、フォント、サイズ、色は周りの文章にそろいます。メニューでは**編集 → ペーストしてスタイルを合わせる**です。

<CcDemo name="match" lang="ja" alt="同じ文字を⌘Vと⌥⇧⌘Vで貼り付けた違いと、「編集」メニューの「ペーストしてスタイルを合わせる」" />

Word、Excel、Googleドキュメントには、それぞれ別のショートカットがあります。

## アプリごとのショートカット

| アプリ | 書式なしで貼り付け |
|---|---|
| メール、メモ、Pages、Keynote、テキストエディット | <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Word | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Microsoft Excel | <kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd>のあと「値」か「テキスト」 |
| Googleドキュメント | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| そのほかのアプリ | 「編集」メニューを確認 |

何も起きないときは「編集」メニューを開いてください。「ペーストしてスタイルを合わせる」「プレーンテキストとして貼り付け」「形式を選択して貼り付け」など、アプリによって名前が違います。グレーになっている場合は、クリップボードに文字が入っていません。

## ここで試す

<CcPaste><div class="tp" data-tp hidden><div class="tp-a"><p class="tp-s"><b style="font-size:27px;font-weight:700;color:#C4266B">金曜まで3割引</b></p><button type="button" class="tp-c"><span>コピー</span><i>コピーしました</i></button></div><div><div class="tp-e" contenteditable="true" role="textbox" aria-multiline="true" aria-label="ここをクリックして貼り付け" data-ph="ここをクリックして貼り付け" spellcheck="false"></div><div class="tp-r"><button type="button" data-m="rich" aria-label="書式付きで貼り付け"><span class="ks"><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="plain" aria-label="文字だけを貼り付け"><span class="ks"><kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd></span></button><button type="button" data-m="x">消す</button></div></div></div></CcPaste>

## Wordでテキストだけを貼り付ける

<kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>を押します。このショートカットがない古いバージョンでは、普通に貼り付けたあと、横に出る小さなボタンから**テキストのみ保持**を選びます。<kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd>で**形式を選択して貼り付け**を開き、**テキスト**を選ぶ方法もあります。

## Excelで値だけを貼り付ける

<kbd>⌃</kbd><kbd>⌘</kbd><kbd>V</kbd>で**形式を選択して貼り付け**が開きます。**値**を選ぶと、数式、色、罫線なしで結果だけが入ります。Webページからコピーした文字の場合は、代わりに**テキスト**が表示されます。

## いつも書式なしで貼り付ける

macOSでは、メニューの項目に新しいショートカットを割り当てられます。<kbd>⌘</kbd><kbd>V</kbd>でいつもスタイルを合わせるようにするには、次のようにします。

1. **システム設定 → キーボード → キーボードショートカット**を開き、**アプリケーションショートカット**を選びます。
2. **+**をクリックし、アプリを1つ選ぶか、**すべてのアプリケーション**を選びます。
3. **メニュータイトル**に`ペーストしてスタイルを合わせる`と、メニューの表示どおりに入力します。英語表示のアプリでは`Paste and Match Style`です。
4. ショートカットの欄をクリックして<kbd>⌘</kbd><kbd>V</kbd>を押し、「完了」をクリックします。

<CcDemo name="appkeys" lang="ja" alt="システム設定の「アプリのショートカット」で「ペーストしてスタイルを合わせる」を⌘Vに設定" />

使えるのは、この名前の項目がメニューにあるアプリだけです。WordとExcelには効きません。アプリによっては、<kbd>⌘</kbd><kbd>V</kbd>で画像を貼り付けられなくなることもあります。まず1つのアプリで試してください。元に戻すには、同じ一覧で選んで**−**をクリックします。

## 貼り付ける前に書式を消す

アプリに書式なしの項目がないときは、先に書式を消します。コピーしてからターミナルを開き、`pbpaste | pbcopy`を実行してください。クリップボードには文字だけが残り、どこでも普通の<kbd>⌘</kbd><kbd>V</kbd>で貼り付けられます。

## どのアプリでも同じ操作で文字だけを貼り付ける

1日に何度も使うなら、クリップボード管理アプリが便利です。どこでも同じキーで済みます。[CleanClip](/jp/)の場合:

- **今回だけ:** <kbd>⌘</kbd><kbd>;</kbd>で最近コピーしたものを開き、選んで<kbd>⇧</kbd><kbd>↩</kbd>を押します。
- **毎回:** **Settings → Paste Format**でプレーンテキストをオンにします。CleanClipから貼り付けるものは、すべて書式なしになります。

<CcDemo name="plain" lang="ja" alt="CleanClipから書式なしで貼り付ける" note="画面は近日公開のCleanClip 3.0" />

履歴の元データには書式が残るので、あとからフォントや色付きで貼り付けることもできます。

## よくある質問

### 書式なし貼り付けのショートカットは？

Apple純正アプリなど多くのアプリでは<kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>、WordとGoogleドキュメントでは<kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>です。

### WindowsのCtrl＋Shift＋Vにあたるものは？

<kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>です。WordとGoogleドキュメントで使えます。反応しないアプリでは<kbd>⌥</kbd>も一緒に押してください。

### 貼り付けても見た目が違うのはなぜ？

「ペーストしてスタイルを合わせる」は、カーソルの周りの文字に合わせます。太字の行に貼り付ければ太字になります。改行やスペースは文章の一部なので、そのまま残ります。

### リンクは残りますか？

残りません。リンク付きの文字は普通の文字になり、URLは消えます。必要ならURLそのものをコピーしてください。

### iPhoneで書式なしで貼り付けるには？

アプリによっては、長押しして**ペーストしてスタイルを合わせる**を選べます。ない場合は、文字だけを扱う入力欄に一度貼り付け、そこからコピーし直します。

---

**まとめてコピー。使うときに、すぐ貼り付け。** [CleanClipをダウンロード](/jp/download.html)

**あわせて読む**

- [Macのクリップボードはどこにありますか？](/jp/articles/mac-clipboard-guide-faq-tips-tricks.html)
- [Macで複数コピーして順番に貼り付ける方法](/jp/articles/copy-and-paste-multiple-items-on-mac.html)
- [Macでクリップボードの履歴を見る方法](/jp/articles/how-to-view-clipboard-history-on-mac.html)
