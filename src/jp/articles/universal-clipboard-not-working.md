---
canonicalUrl: 'https://cleanclip.cc/jp/articles/universal-clipboard-not-working'
discuss: false
metaTitle: "MacとiPhoneでクリップボードが共有できないときの対処法"
description: "iPhoneでコピーしたのにMacで貼り付けられない。ユニバーサルクリップボードが使えないときに確認する設定を、順番に説明します。"
updated: '2026-12-25'
images: ["/demo/shots/universal.ja.webp", "/demo/shots/handoff.ja.webp", "/demo/shots/keyboard.ja.webp"]
---

# MacとiPhoneでクリップボードが共有できないとき

*2026年12月25日更新*

片方でコピーして、もう片方で貼り付ける機能を「ユニバーサルクリップボード」といいます。できないときは、次の4つのどれかが原因のことがほとんどです。**両方のデバイスで**確認してください。

<CcCheck><ul><li><span><b>同じApple Account</b>でサインインしている。</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>Wi-FiとBluetooth</b>がどちらもオンになっている。</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>Handoff</b>がオンになっている。</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span>2台が<b>10m以内</b>にある。</span><div><label><input type="checkbox">Mac ↔ iPhone</label></div></li></ul><p>4つとも問題なければ、両方を再起動し、短い文字でもう一度試します。</p></CcCheck>

<CcDemo name="universal" lang="ja" alt="ユニバーサルクリップボード：iPhoneでコピーした住所をMacで⌘Vで貼り付ける" />

## Handoffをオンにする

ユニバーサルクリップボード専用のスイッチはありません。Handoffの設定で動きます。

**Mac（macOS 13以降）:** **システム設定 → 一般 → AirDropと連係**（バージョンによっては**AirDropとHandoff**）を開き、**このMacとiCloudデバイス間でのHandoffを許可**をオンにします。

**iPhone、iPad:** **設定 → 一般 → AirPlayと連係**（または**AirPlayとHandoff**）を開き、**Handoff**をオンにします。

<CcDemo name="handoff" lang="ja" alt="Macのシステム設定とiPhoneの設定でHandoffをオンにした画面" />

すでにオンなら、両方で一度オフにし、数秒待ってからオンに戻します。

## それでもできないときの確認手順

1. **両方のロックを解除**し、画面をつけておきます。
2. **コピーし直して、すぐに貼り付けます。** コピーした内容がもう1台に残るのは短い間だけです。どちらかで別のものをコピーしても、入れ替わります。
3. **まず短い文字で試します。** 文字は届くのに大きなファイルが届かないなら、接続は正常です。ファイルはAirDropで送りましょう。
4. **iPhoneのペーストの許可を確認します。** 以前「許可しない」を選んだ場合は、**設定**で貼り付け先のアプリを開き、**ほかのアプリからペースト**を確認します。
5. **両方を再起動します。**
6. **両方のOSをアップデートします。**
7. **会社や学校のデバイス**なら、管理者がHandoffをオフにしていないか聞いてみてください。

## コピー＆ペースト自体ができない場合

Macの同じアプリの中でコピーと貼り付けを試します。それもできないなら、アクティビティモニタで`pboard`を検索し、選んで終了してください。macOSが自動で起動し直します。ほかの対処は[Macのクリップボードの使い方](/jp/articles/mac-clipboard-guide-faq-tips-tricks.html)にあります。

## ユニバーサルクリップボードにできないこと

正常に動いていても、すぐに1回貼り付けるための機能です。

- 届くのは最新の1つだけ。一覧で前のものに戻ることはできません。
- しばらくすると消えます。
- 2台が近くにある必要があります。

朝Macでコピーしたものを、午後にiPhoneで使うことはできません。それには、同期できるコピー履歴が必要です。

## MacとiPhoneで同じコピー履歴を使う

[CleanClip](/jp/)はコピーした内容を保存し、自分のiCloudで同期します。2台が近くになくても、同時に電源が入っていなくてもかまいません。

1. MacとiPhoneに[CleanClip](/jp/download.html) ([iPhone](https://ios.cleanclip.cc/))を入れます。
2. 両方で同じApple Accountにサインインし、それぞれCleanClipの設定でiCloud同期をオンにします。
3. iPhoneにCleanClipキーボードを追加し、フルアクセスを許可します。

これで、MacでコピーしたものがiPhoneのキーボードに並び、タップすると入ります。反対に、iPhoneでコピーしたあとはCleanClipかそのキーボードを一度開いてください。iOSでは、アプリがバックグラウンドでクリップボードを読めないためです。

<CcDemo name="keyboard" lang="ja" alt="iPhoneのCleanClipキーボードに表示されたコピー履歴" note="画面は近日公開のCleanClip 3.0" />

| | ユニバーサルクリップボード | CleanClipで同期した履歴 |
|---|---|---|
| 使えるもの | 最新の1つ | これまでの履歴 |
| 残る期間 | 短い間だけ | 自分で決められる |
| 近くに置く必要 | あり（10m以内） | なし |
| 速さ | すぐ | iCloudの同期しだい |
| 価格 | 標準機能で無料 | 無料で試せる |

両方を一緒に使えます。今コピーしたものはユニバーサルクリップボード、それより前のものは履歴、と使い分けてください。

## よくある質問

### 同じWi-Fiにつなぐ必要はありますか？

Appleが挙げている条件は、Wi-FiとBluetoothがオンで、デバイスが近くにあることです。同じネットワークにつなぐ必要があるとは書かれていません。

### ユニバーサルクリップボードの内容はいつまで残りますか？

Appleの説明では「しばらくの間」、またはどちらかで別のものをコピーするまでです。コピーしたら早めに貼り付けてください。

### ユニバーサルクリップボードをオフにするには？

使いたくないデバイスでHandoffをオフにします。ほかのアプリのHandoffも使えなくなります。

### 片方向だけできないのはなぜ？

多くの場合、片方のHandoffかBluetoothがオフになっているか、iPhoneのアプリにペーストが許可されていません。貼り付ける側だけでなく、両方を確認してください。

### WindowsやAndroidでも使えますか？

使えません。ユニバーサルクリップボードはAppleのデバイス同士の機能です。

---

**まとめてコピー。使うときに、すぐ貼り付け。** [CleanClipをダウンロード](/jp/download.html)

**あわせて読む**

- [iPhoneでクリップボードの履歴を見る方法](/jp/articles/iphone-clipboard-history.html)
- [Macでクリップボードの履歴を見る方法](/jp/articles/how-to-view-clipboard-history-on-mac.html)
- [Macのクリップボードはどこにありますか？](/jp/articles/mac-clipboard-guide-faq-tips-tricks.html)
