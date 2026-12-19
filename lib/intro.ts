import { siteConfig } from "@/site.config";

export const INTRO_SEEN_KEY = "intro-seen";
const SEEN_KEY = INTRO_SEEN_KEY;

/**
 * Script exécuté avant l'affichage de la page : décide s'il faut sauter
 * l'intro, et lance la vidéo au plus tôt (sans attendre React).
 */
export function introBootScript() {
  const { intro } = siteConfig;
  const cfg = JSON.stringify({ homeOnly: intro.homeOnly, session: intro.frequency === "session", key: SEEN_KEY });
  return `(function(){var d=document.documentElement,c=${cfg};try{
var skip=(c.homeOnly&&location.pathname!=="/")
||/bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)
||matchMedia("(prefers-reduced-motion: reduce)").matches
||(c.session&&sessionStorage.getItem(c.key));
if(skip){d.classList.add("intro-done");return}
}catch(e){d.classList.add("intro-done")}})()`;
}

/** Démarre la vidéo dès que la balise existe, avant le chargement de React. */
export const introStartScript = `(function(){if(document.documentElement.classList.contains("intro-done"))return;var v=document.getElementById("intro-video");if(!v)return;v.muted=true;v.preload="auto";var p=v.play();if(p&&p.catch)p.catch(function(){})})()`;
