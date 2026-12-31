/* First-visit welcome screen */
(() => {
  const screen = document.getElementById("welcome-screen");
  const enterButton = document.getElementById("enter-portfolio");
  if (!screen || !enterButton) return;

  const storageKey = "ddpPortfolioWelcomeSeen";
  let hasVisited = false;

  try {
    hasVisited = window.localStorage.getItem(storageKey) === "true";
  } catch (_) {
    // If storage is unavailable, show the welcome screen for this visit only.
  }

  if (!hasVisited) {
    screen.classList.remove("is-hidden");
    screen.setAttribute("aria-hidden", "false");
    document.body.classList.add("welcome-open");
    enterButton.focus({ preventScroll: true });
  } else {
    screen.setAttribute("aria-hidden", "true");
  }

  const enterPortfolio = () => {
    try {
      window.localStorage.setItem(storageKey, "true");
    } catch (_) {
      // The overlay still closes if browser storage is disabled.
    }
    screen.classList.add("is-hidden");
    screen.setAttribute("aria-hidden", "true");
    document.body.classList.remove("welcome-open");
    const main = document.getElementById("main-content");
    if (main) main.setAttribute("tabindex", "-1");
  };

  enterButton.addEventListener("click", enterPortfolio);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !screen.classList.contains("is-hidden")) {
      enterPortfolio();
    }
  });
})();
