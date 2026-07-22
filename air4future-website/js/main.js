/* AIR4FUTURE — entry point */
import { CONFIG } from "./config.js";
import { initReveal, initCounters } from "./modules/reveal.js";
import { initNav } from "./modules/nav.js";
import { initFaq } from "./modules/faq.js";
import { initForms } from "./modules/forms.js";
import { initHeroVideo, initScrollFx, initStory } from "./modules/scroll-fx.js";

initNav();
initReveal();
initCounters();
initFaq();
initForms(CONFIG);
initHeroVideo();
initScrollFx();
initStory();
