/* Scroll-linked effects: hero parallax + optional video loop,
   manifesto word highlight, story image crossfade, portfolio parallax.
   All effects are transform/opacity only and fully skipped under
   prefers-reduced-motion. */

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initHeroVideo() {
  /* Upgrade the hero still to a video loop if the file exists.
     Drop a graded clip at assets/video/hero-loop.mp4 and reload. */
  const media = document.querySelector(".hero-media");
  if (!media || reduced) return;
  const src = "assets/video/hero-loop.mp4";
  fetch(src, { method: "HEAD" })
    .then((res) => {
      const type = res.headers.get("content-type") || "";
      if (!res.ok || !type.startsWith("video")) return;
      const v = document.createElement("video");
      Object.assign(v, {
        src,
        muted: true,
        loop: true,
        playsInline: true,
        autoplay: true,
        preload: "metadata",
      });
      v.setAttribute("aria-hidden", "true");
      v.addEventListener("canplay", () => {
        media.appendChild(v);
        requestAnimationFrame(() => media.querySelector("img")?.remove());
      });
    })
    .catch(() => {});
}

export function initScrollFx() {
  if (reduced) {
    document
      .querySelectorAll(".manifesto-line .w")
      .forEach((w) => w.classList.add("on"));
    const first = document.querySelector(".story-figure img");
    if (first) first.classList.add("is-active");
    return;
  }

  const heroMedia = document.querySelector(".hero-media");
  const manifesto = document.querySelector(".manifesto");
  const words = [...document.querySelectorAll(".manifesto-line .w")];
  const workItems = [...document.querySelectorAll(".work-item")];

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;

    /* Hero parallax */
    if (heroMedia && scrollY < vh * 1.2) {
      heroMedia.style.transform = `translateY(${scrollY * 0.22}px)`;
    }

    /* Manifesto word-by-word highlight */
    if (manifesto && words.length) {
      const r = manifesto.getBoundingClientRect();
      const total = r.height - vh;
      const p = Math.min(Math.max(-r.top / total, 0), 1);
      const on = Math.round(p * words.length * 1.25);
      words.forEach((w, i) => w.classList.toggle("on", i < on));
    }

    /* Portfolio parallax */
    for (const item of workItems) {
      const r = item.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const offset = (r.top + r.height / 2 - vh / 2) / vh;
      const py = Math.max(-22, Math.min(22, offset * -30));
      item.querySelector("img").style.setProperty("--py", py.toFixed(1) + "px");
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  update();
}

export function initStory() {
  const beats = [...document.querySelectorAll(".beat")];
  const imgs = [...document.querySelectorAll(".story-figure img")];
  if (!beats.length || !imgs.length) return;

  const activate = (idx) => {
    imgs.forEach((im, i) => im.classList.toggle("is-active", i === idx));
  };
  activate(0);
  if (reduced || !("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const beat = e.target;
        beats.forEach((b) => b.classList.remove("is-active"));
        beat.classList.add("is-active");
        activate(parseInt(beat.dataset.img, 10) || 0);
      }
    },
    { rootMargin: "-42% 0px -42% 0px" }
  );
  beats.forEach((b) => io.observe(b));
}
