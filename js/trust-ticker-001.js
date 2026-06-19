/* TRUST TICKER 001 */

const ticker = document.querySelector("[data-trust-ticker]");

if (ticker) {
  const group = ticker.querySelector(".trust-ticker-001__group");

  if (group) {
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    ticker.appendChild(clone);

    let position = 0;
    const speed = 0.55;

    function animateTicker() {
      position -= speed;

      if (Math.abs(position) >= group.offsetWidth) {
        position = 0;
      }

      ticker.style.transform = `translateX(${position}px)`;

      requestAnimationFrame(animateTicker);
    }

    animateTicker();
  }
}