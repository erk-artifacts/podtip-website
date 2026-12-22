"use strict";

// 狭い画面ではメニューを開閉する。JavaScript が無効でもリンクは表示する。
const header = document.querySelector(".header");
const button = header.querySelector(".menu-toggle");
const menu = document.getElementById("menu");
button.hidden = false;

function setMenu(open) {
  button.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}

button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("click", event => {
  if (menu.classList.contains("open") && !button.contains(event.target)) setMenu(false);
});
header.addEventListener("focusout", event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    button.focus();
  }
});

// 縦並びのとき、前の画面が閉じても選んだ見出しを見失わないようにする。
for (const summary of document.querySelectorAll(".steps summary")) {
  summary.addEventListener("click", () => {
    if (!matchMedia("(max-width: 720px)").matches) return;
    const step = summary.closest("details");
    requestAnimationFrame(() => {
      const top = step.getBoundingClientRect().top;
      if (step.open && (top < 0 || top > innerHeight / 3)) {
        step.scrollIntoView({ block: "start", behavior: "instant" });
      }
    });
  });
}

// 番組の確認方法へのリンクでは、回答を開いた状態で移動する。
const ownership = document.getElementById("ownership");
function openAnswer() {
  if (location.hash === "#ownership") ownership.open = true;
}
openAnswer();
window.addEventListener("hashchange", openAnswer);
document.querySelector('a[href="#ownership"]').addEventListener("click", () => {
  ownership.open = true;
});
