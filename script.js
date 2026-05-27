const revealItems = document.querySelectorAll("[data-reveal]");
const canTrackPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", x + "%");
    card.style.setProperty("--my", y + "%");
  });
});

if (canTrackPointer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let cursorX = window.innerWidth / 2;
  let cursorY = window.innerHeight / 2;
  let rafId = 0;

  const writeCursor = () => {
    document.body.classList.add("has-pointer");
    document.documentElement.style.setProperty("--cursor-x", cursorX + "px");
    document.documentElement.style.setProperty("--cursor-y", cursorY + "px");
    rafId = 0;
  };

  window.addEventListener("pointermove", (event) => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    if (!rafId) rafId = window.requestAnimationFrame(writeCursor);
  });

  window.addEventListener("pointerdown", () => document.body.classList.add("pointer-active"));
  window.addEventListener("pointerup", () => document.body.classList.remove("pointer-active"));
  window.addEventListener("pointerleave", () => document.body.classList.remove("has-pointer"));

  document.querySelectorAll(".hero-panel").forEach((panel) => {
    const map = panel.querySelector(".system-map");

    panel.addEventListener("pointermove", (event) => {
      const rect = panel.getBoundingClientRect();
      const localX = (event.clientX - rect.left) / rect.width;
      const localY = (event.clientY - rect.top) / rect.height;
      panel.style.setProperty("--tilt-x", (localX - 0.5) * 8 + "deg");
      panel.style.setProperty("--tilt-y", (0.5 - localY) * 6 + "deg");

      if (!map) return;
      const mapRect = map.getBoundingClientRect();
      const mapX = ((event.clientX - mapRect.left) / mapRect.width) * 100;
      const mapY = ((event.clientY - mapRect.top) / mapRect.height) * 100;
      map.style.setProperty("--map-x", Math.max(0, Math.min(100, mapX)) + "%");
      map.style.setProperty("--map-y", Math.max(0, Math.min(100, mapY)) + "%");
    });

    panel.addEventListener("pointerleave", () => {
      panel.style.setProperty("--tilt-x", "0deg");
      panel.style.setProperty("--tilt-y", "0deg");
    });
  });
}
