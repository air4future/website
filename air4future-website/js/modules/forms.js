/* Kit (ConvertKit) email capture with graceful Instagram fallback,
   plus config-driven links and live member count. */

export function initForms(CONFIG) {
  /* Inject config-driven values */
  document
    .querySelectorAll("[data-member-count]")
    .forEach((el) => (el.textContent = CONFIG.MEMBER_COUNT));

  const links = {
    skool: CONFIG.SKOOL_URL,
    instagram: CONFIG.INSTAGRAM_URL,
    youtube: CONFIG.YOUTUBE_URL,
    tiktok: CONFIG.TIKTOK_URL,
  };
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = links[a.dataset.link];
    if (url) a.href = url;
  });
  document
    .querySelectorAll("[data-email]")
    .forEach((a) => (a.href = "mailto:" + CONFIG.CONTACT_EMAIL));

  /* Forms */
  document.querySelectorAll("form[data-kit]").forEach((form) => {
    if (!CONFIG.KIT_FORM_ID) {
      form.classList.add("is-fallback");
      return;
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const status = form.querySelector(".form-status");
      const btn = form.querySelector('button[type="submit"]');
      const email = input.value.trim();
      if (!email) return;

      btn.disabled = true;
      status.className = "form-status";
      status.textContent = "Sending…";
      try {
        const res = await fetch(
          `https://app.kit.com/forms/${CONFIG.KIT_FORM_ID}/subscriptions`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email_address: email }),
          }
        );
        if (!res.ok) throw new Error("kit " + res.status);
        status.textContent = form.dataset.success;
        status.classList.add("ok");
        form.reset();
      } catch {
        status.textContent =
          "That did not go through. Try again, or DM me on Instagram.";
        status.classList.add("err");
      } finally {
        btn.disabled = false;
      }
    });
  });
}
