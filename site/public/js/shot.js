// "Fire one shot" arithmetic explorer on /fusion/ (CSP-safe external script).
(() => {
  const btn = document.querySelector("[data-fire-shot]");
  const out = document.querySelector("[data-shot-readout]");
  if (!btn || !out) return;
  let count = 0;
  const modes = [
    { name: "ALEPH single pulse (0.85 PW, 30 fs, 800 nm)", targets: 1, equiv: "3,040,000x Rawhide Unit 1 peak (arithmetic: 0.85 PW / 280 MW)" },
    { name: "ALEPH burst (3.3 Hz for 1 s)", targets: 3, equiv: "3.3 shots per second burst rate (LaserNetUS)" },
    { name: "ATLAS target rate (10 Hz for 1 s)", targets: 10, equiv: "10 targets per second -> 864,000 targets per day per machine (arithmetic: 10 x 86,400)" },
  ];
  btn.removeAttribute("hidden");
  btn.addEventListener("click", () => {
    const mode = modes[count % modes.length];
    count += 1;
    out.textContent = `Shot #${count} (${mode.name}): ${mode.equiv}. Grid power delivered today: 0 W.`;
  });
})();
