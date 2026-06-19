/* WHY US 003 — Scroll Pillar Reveal */

const pillarSection = document.querySelector("[data-pillar-reveal]");

if (pillarSection) {
  const pillars = pillarSection.querySelectorAll("[data-pillar]");

  function setActivePillar(index) {
    pillars.forEach((pillar) => {
      pillar.classList.toggle(
        "is-active",
        pillar.dataset.pillar === String(index)
      );
    });
  }

  function updatePillars() {
    const rect = pillarSection.getBoundingClientRect();
    const scrollLength = pillarSection.offsetHeight - window.innerHeight;

    let progress = 0;

    if (rect.top < 0) {
      progress = Math.abs(rect.top) / scrollLength;
    }

    progress = Math.max(0, Math.min(1, progress));

    let index = 0;

    if (progress > 0.30) index = 1;
    if (progress > 0.55) index = 2;
    if (progress > 0.80) index = 3;

    setActivePillar(index);
  }

  window.addEventListener("scroll", updatePillars);
  window.addEventListener("resize", updatePillars);

  setActivePillar(0);
  updatePillars();
}