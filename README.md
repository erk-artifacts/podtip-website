# PodTip 公式サイト

[PodTip の紹介ページ](https://erk-artifacts.github.io/podtip-website/)とアプリの利用案内を GitHub Pages で公開しています。HTML、CSS、JavaScript だけで動きます。通常の更新にビルドは不要です。

## 紹介ページ

- `index.html`（日本語）と `index-en.html`（英語）に紹介文、FAQ、Google Play・TestFlight・お問い合わせフォームへのリンク、SNS でシェアしたときの表示内容があります。リンクは JavaScript を無効にしても使えます。配布先を変えるときは、両言語の冒頭・FAQ・フッターの3か所を更新してください。次のバージョンの公開準備中も、配布先のボタンは残し、冒頭のボタンの下と FAQ で公開状況を案内します。
- `css/style.css` に配色、レイアウト、レコードの装飾があります。`js/main.js` はスマートフォンのメニューと、使い方や FAQ を開くときの位置を調整します。
- 画像はアプリの開発リポジトリの `store-assets/` と `assets/favicon.png` を使用しています。`assets/screenshots/` の番号は掲載用の画像と共通です。画面を差し替えるときは代替テキストも更新します。Google Play のバッジには公式素材（[日本語](https://play.google.com/intl/ja/badges/static/images/badges/ja_badge_web_generic.png)・[英語](https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png)）を使用しています。
- `assets/fonts/` はアプリと同じ Zen Kaku Gothic New の Medium と Black を、紹介ページで使用する文字に絞って WOFF2 にしたものです。新しい文字には端末のフォントが使われます。著作権表示と SIL Open Font License 1.1 は [ライセンス](licenses.html) に収録しています。

## 更新と公開

1. アプリ側のストア掲載原稿、配布記録、公開中の [Google Play の説明](https://play.google.com/store/apps/details?id=com.erklab.podcast&hl=ja)と [TestFlight の参加ページ](https://testflight.apple.com/join/GjQgpF47)を照合します。iOS 版の更新時には、参加受付と新規登録の状況も確認してください。
2. アプリ側の `docs/legal/` から生成される `privacy.html`、`terms.html`、`licenses.html`、`delete-account.html` はアプリ内文書と共通です。変更があるときはアプリ側の正本を直して `npm run privacy:build` を実行し、生成された4ファイルをこのサイトのルートに反映します。
3. このフォルダで `python -m http.server 8000 --bind 127.0.0.1` を実行し、[ローカルの表示](http://127.0.0.1:8000/)を確認します。スマートフォン幅とパソコン幅で、メニュー、使い方の画面切り替え、FAQ、外部リンク、利用案内を確認してください。
4. `main` に push すると自動公開されます。公開後にトップページと画像、利用案内の4ページが開けることを確認してください。
