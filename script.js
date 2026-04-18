(function initTheme() {
  const key = "theme-preference";
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const saved = localStorage.getItem(key);
  const initialTheme = saved || (prefersDark ? "dark" : "light");

  root.setAttribute("data-theme", initialTheme);

  const toggleButton = document.querySelector("[data-theme-toggle]");
  if (!toggleButton) return;

  toggleButton.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(key, next);
  });
})();
