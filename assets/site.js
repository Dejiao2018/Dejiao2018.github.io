/* Theme switch. The theme is set before the first paint by the inline script in <head>;
   this file only wires the button. The choice is saved; ?theme=dark or ?theme=light also sets it. */
(function () {
  var root = document.documentElement;
  var btn = document.querySelector("[data-theme-toggle]");
  if (!btn) return;
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function current() {
    var t = root.getAttribute("data-theme");
    if (t === "dark" || t === "light") return t;
    return media.matches ? "dark" : "light";
  }
  function label() {
    var next = current() === "dark" ? "light" : "dark";
    var text = "Switch to the " + next + " theme";
    btn.setAttribute("data-next", next);  /* the icon shows where a click goes: moon = dark, sun = light */
    btn.setAttribute("aria-label", text);
    btn.title = text;
  }
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
  if (media.addEventListener) media.addEventListener("change", label);
  btn.hidden = false;
  label();
})();
