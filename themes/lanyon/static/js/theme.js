// Loaded in <head> so the saved theme is applied before the page is drawn.
(() => {
  const root = document.documentElement;
  const themes = ["gruvbox", "dark", "light"];

  const label = () => {
    const button = document.getElementById("theme");
    if (button) button.setAttribute("aria-label", `theme: ${root.dataset.theme}`);
  };

  const apply = () => {
    let saved;
    try { saved = localStorage.getItem("theme"); } catch { /* storage blocked */ }
    if (themes.includes(saved)) root.dataset.theme = saved;
    label();
  };

  apply();
  // Also runs when the browser restores a page after pressing back.
  addEventListener("pageshow", apply);
  addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme");
    apply();
    button.hidden = false;
    button.addEventListener("click", () => {
      const next = themes[(themes.indexOf(root.dataset.theme) + 1) % themes.length];
      root.dataset.theme = next;
      label();
      try { localStorage.setItem("theme", next); } catch { /* not remembered */ }
    });
  });
})();
