// Copy buttons for /ai/: progressive enhancement under CSP script-src 'self'.
(() => {
  let status = document.querySelector("[data-copy-status]");
  if (!status) {
    status = document.createElement("p");
    status.className = "visually-hidden";
    status.setAttribute("role", "status");
    status.setAttribute("data-copy-status", "");
    (document.querySelector("main") ?? document.body).append(status);
  }
  const say = (button, text, fallback) => {
    button.textContent = text;
    status.textContent = text;
    clearTimeout(button._copyTimer);
    button._copyTimer = setTimeout(() => {
      button.textContent = fallback;
      status.textContent = "";
    }, 2000);
  };
  for (const button of document.querySelectorAll("button[data-copy]")) {
    const target = document.getElementById(button.dataset.copy ?? "");
    if (!target) continue;
    const label = button.textContent || "Copy";
    button.removeAttribute("hidden");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(target.textContent ?? "");
        say(button, "Copied", label);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(target);
        const selection = getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        say(button, "Selected", label);
      }
    });
  }
})();
