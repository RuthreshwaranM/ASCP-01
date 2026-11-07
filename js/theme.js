/* ============================================================
   THEME.JS — dark/light toggle.
   Adds a button to the header and remembers the choice.
   ============================================================ */
(function () {
  "use strict";
  var root = document.documentElement;

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function apply(t) {
    if (t === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    try { localStorage.setItem("theme", t); } catch (e) {}
    var b = document.querySelector(".theme-btn");
    if (b) {
      b.textContent = t === "dark" ? "☀️" : "🌙";
      b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  function init() {
    var bar = document.querySelector(".topbar");
    if (!bar) return false;
    if (bar.querySelector(".theme-btn")) return true;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "theme-btn";
    b.addEventListener("click", function () {
      apply(current() === "dark" ? "light" : "dark");
    });
    var burger = bar.querySelector(".topbar__toggle");
    bar.insertBefore(b, burger || null);
    apply(current());
    return true;
  }

  if (!init()) {
    var mo = new MutationObserver(function () { if (init()) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
})();