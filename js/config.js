// ============================================================
// ★ ページの一部に組み込む URL・メールアドレスは、このファイルの
//   ここだけを書き換えます ★
//
// 現在 使っている設定:
//   (1) feedbackFormUrl … プライバシーポリシーのお問い合わせ欄に
//       表示する「フィードバックフォーム」の送信URL
//   (2) contactEmail … 同じくお問い合わせ欄に載せるメールアドレス
//       （mailto: リンクになります）
//
// 書き換えて GitHub に push すると、1〜2 分でサイトに自動反映されます。
// 「PASTE_〜」のままでもページは壊れません（リンクが「準備中」になります）。
// ============================================================

const SITE_URLS = {
  // (1) フィードバック用 Google フォームの送信URL（例: https://forms.gle/xxxxx）
  feedbackFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeZ3hIXp8O8VImAIhXWKQq2GS7PS_gMR2AdncaEXlw9ci13Fg/viewform",

  // (2) プライバシーポリシーに載せるお問い合わせ先のメールアドレス
  //     （例: podtip@example.com）。公開して良いアドレスを書いてください。
  contactEmail: "PASTE_CONTACT_EMAIL_HERE",
};
