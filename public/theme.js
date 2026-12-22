/* Theme persistence. Light is default; only a manual toggle ever sets dark. Page still works without this file. */
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  if (stored === "dark") root.dataset.theme = "dark";
  document.addEventListener("DOMContentLoaded", function () {
    var box = document.getElementById("theme-toggle");
    if (!box) return;
    box.checked = root.dataset.theme === "dark";
    box.addEventListener("change", function () {
      var next = box.checked ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  });
})();
