// Ambient loop control: respects prefers-reduced-motion and lets visitors pause or play any loop.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  for (const figure of document.querySelectorAll("[data-loop]")) {
    const video = figure.querySelector("video");
    const button = figure.querySelector("[data-loop-toggle]");
    if (!video || !button) continue;
    let held = false;

    const label = () => {
      button.textContent = video.paused ? "Play the loop" : "Pause the loop";
    };
    const play = () => {
      if (!still.matches && !held) video.play()?.catch(label);
    };
    const syncMotion = () => {
      button.hidden = still.matches;
      if (still.matches) video.pause();
      label();
    };

    video.addEventListener("play", label);
    video.addEventListener("pause", label);
    addEventListener("scroll", play, { once: true, passive: true });
    button.addEventListener("click", () => {
      if (video.paused) {
        held = false;
        play();
      } else {
        held = true;
        video.pause();
      }
    });
    still.addEventListener("change", syncMotion);
    syncMotion();
  }
})();
