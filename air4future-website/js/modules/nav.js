/* Glass nav: scrolled state, mobile menu, active-section highlight. */

export function initNav() {
  const nav = document.querySelector(".nav");
  const burger = document.querySelector(".nav-burger");
  const menuLinks = document.querySelectorAll(".mobile-menu a");

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      nav.classList.toggle("is-scrolled", scrollY > 24);
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  menuLinks.forEach((a) => a.addEventListener("click", closeMenu));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* Highlight the nav link of the section in view */
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const map = new Map(
    links
      .map((a) => [document.querySelector(a.getAttribute("href")), a])
      .filter(([s]) => s)
  );
  if (map.size && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const link = map.get(e.target);
          if (e.isIntersecting) {
            links.forEach((a) => a.classList.remove("is-active"));
            link.classList.add("is-active");
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    [...map.keys()].forEach((s) => io.observe(s));
  }
}
