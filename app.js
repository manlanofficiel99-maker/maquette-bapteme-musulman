"use strict";
{
const C = window.INVITATION, $ = id => document.getElementById(id);
const el = (tag, texte, classe) => { const e = document.createElement(tag); if (texte != null) e.textContent = texte; if (classe) e.className = classe; return e; };
const mettre = (id, t) => { $(id).textContent = t; };
/* Démonstration : la cérémonie est toujours dans 3 jours, la naissance il y a 3 jours */
const JOUR = 864e5, dans = (n, iso) => new Date(new Date(Date.now() + n * JOUR).toISOString().slice(0, 10) + iso.slice(10));
const apercu = C.demo && new URLSearchParams(location.search).has("apres"), ecart = apercu ? 0 : 3;
const [debut, fin, annonce] = [C.debut, C.fin, C.annonce].map(d => C.dateAuto ? dans(ecart, d) : new Date(d));
/* Le prénom reste secret jusqu'à l'annonce */
const devoile = Boolean(C.prenom) && (apercu || Date.now() >= annonce);
const nomAffiche = devoile ? C.prenom : C.secret.titre;
const dePrenom = devoile ? (/^[aeiouyhéèêàâîïôû]/i.test(C.prenom) ? "d'" : "de ") + C.prenom : C.secret.message;
const naissance = C.dateAuto ? new Date(debut - 6 * JOUR) : new Date(C.naissance + "T12:00:00Z");
const nomJour = (d, w) => new Intl.DateTimeFormat("fr-FR", { weekday: w || "long", timeZone: "Africa/Ouagadougou" }).format(d);
const dateLongue = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Ouagadougou" }).format(debut);
const Date1 = dateLongue[0].toUpperCase() + dateLongue.slice(1);
const wa = (numero, texte) => "https://wa.me/" + String(numero).replace(/\D/g, "") + "?text=" + encodeURIComponent(texte);
const versMaps = lieu => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lieu);


/* Textes */
mettre("logo", nomAffiche); mettre("prenom", nomAffiche); mettre("date", Date1 + ", " + C.ville);
mettre("salut", C.salut); mettre("mot", devoile ? C.motApres : C.mot); mettre("parents", C.parents); mettre("tenue", C.tenue); mettre("label-voeu", "Une doua pour " + (devoile ? C.prenom : C.secret.pour) + " (facultatif)");
mettre("cadeau-titre", C.cadeau.titre); mettre("cadeau-texte", C.cadeau.texte); mettre("limite", "avant " + nomJour(new Date(debut - JOUR)) + " soir");
mettre("pied-noms", nomAffiche); mettre("pied-date", "Baptême, " + dateLongue + ", " + C.ville);
mettre("arabe", devoile ? C.prenomArabe : ""); $("arabe").hidden = !devoile || !C.prenomArabe;
if (devoile) { document.title = "Le baptême " + dePrenom; mettre("consigne", "Vous n'avez pas encore répondu ? Écrivez-nous, même pour une simple doua."); }
if (C.photos.bebe) { $("bebe").src = C.photos.bebe; $("bebe").alt = C.descriptions.bebe; } else $("bebe").hidden = true;
if (!devoile) {
  mettre("homonyme-titre", C.secret.question); mettre("homonyme-texte", C.secret.texte);
  mettre("homonyme-sens", "Revenez sur cette page " + nomJour(annonce) + " à partir de " + annonce.getUTCHours() + " h : son prénom y sera brodé.");
  $("photo-homonyme").hidden = true; $("cachette").hidden = false; $("voir-apres").hidden = !C.demo;
} else if (C.homonyme) {
  mettre("homonyme-titre", C.homonyme.titre); mettre("homonyme-texte", C.homonyme.texte); mettre("homonyme-sens", C.homonyme.sens);
  if (C.photos.homonyme) { $("photo-homonyme").src = C.photos.homonyme; $("photo-homonyme").alt = C.descriptions.homonyme; } else { $("arche").hidden = true; $("homonyme").classList.add("seul"); }
} else { $("homonyme").hidden = true; $("lien-homonyme").hidden = true; }
$("demo").hidden = !C.demo;
$("contact").href = wa(C.whatsapp, "Bonjour, j'ai une question sur le baptême " + dePrenom + ".");
if (C.signature.whatsapp) {
  const a = el("a", C.signature.texte); a.href = wa(C.signature.whatsapp, "Bonjour, je voudrais une invitation comme celle " + dePrenom + ".");
  a.target = "_blank"; a.rel = "noopener noreferrer"; $("signature").append(a);
} else mettre("signature", C.signature.texte);
$("signe").hidden = !C.signature.texte;

/* Lien personnalisé : index.html?invite=Tante Fati */
const invite = (new URLSearchParams(location.search).get("invite") || "").trim().slice(0, 60);
mettre("pour", invite ? invite + ", venez à son baptême" : "Venez à son baptême");
if (invite) $("nom").value = invite;
mettre("voile-texte", (t => invite ? invite + ", " + t : t[0].toUpperCase() + t.slice(1))(devoile ? C.ouvertureApres : C.secret.ouverture));

/* Temps restant, en une phrase */
const jours = Math.floor(debut / JOUR) - Math.floor(Date.now() / JOUR);
if (jours < 0) mettre("pour", "Son baptême a eu lieu");
if (devoile) mettre("ouvrir", "Découvrir son prénom");
mettre("chut", devoile ? "" : "Son prénom sera dit ce matin-là."); $("chut").hidden = devoile;
mettre("attente", jours > 1 ? "Dans " + jours + " jours, à " + C.programme[0].heure : jours === 1 ? "C'est demain, à " + C.programme[0].heure : jours === 0 ? "C'est aujourd'hui" : "Merci d'avoir été là");

/* Prénom long : il rétrécit pour tenir sur l'écran */
function ajuster() {
  const t = $("prenom"); t.style.fontSize = "";
  const s = getComputedStyle(t.parentElement), place = t.parentElement.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), r = document.createRange(); r.selectNodeContents(t);
  const large = r.getBoundingClientRect().width;
  if (place > 0 && large > place) t.style.fontSize = Math.floor(parseFloat(getComputedStyle(t).fontSize) * place / large) + "px";
}
ajuster(); addEventListener("resize", ajuster); document.fonts.ready.then(ajuster); addEventListener("load", ajuster);

/* Programme : l'aiguille coud d'une étape à l'autre */
C.programme.forEach(p => {
  const li = el("li"), aide = el("div", null, "aide");
  li.append(el("p", p.heure, "heure"), el("h3", p.titre), el("p", p.lieu, "ou"), el("p", p.detail));
  if (p.contact) { const t = el("p", null, "guide"); t.append(el("b", p.contact.nom), " " + p.contact.accueil + "\u00a0: ", el("span", p.contact.numero)); li.append(t); }
  if (p.recherche) { const a = el("a", "Itinéraire", "btn plein"); a.href = versMaps(p.recherche); a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", "Itinéraire vers " + p.lieu); aide.append(a); }
  if (p.contact) { const a = el("a", "Appeler " + p.contact.nom, "btn trait"); a.href = "tel:" + p.contact.numero.replace(/[^+\d]/g, ""); aide.append(a); }
  if (aide.childElementCount) li.append(aide);
  $("etapes").append(li);
});
/* Les sept jours, de la naissance au prénom */
for (let i = 0; i < 7; i++) {
  const d = new Date(+naissance + i * JOUR), li = el("li");
  const b = el("b", nomJour(d)); b.dataset.court = nomJour(d, "short"); li.append(el("i"), b, el("span", i === 0 ? "Elle est née" : i === 6 ? "Son prénom" : "")); $("sept").append(li);
}

/* Lieu */
mettre("lieu-nom", C.lieu.nom); mettre("lieu-adresse", C.lieu.adresse); mettre("lieu-repere", C.lieu.repere);
$("itineraire").href = versMaps(C.lieu.recherche);
$("carte").src = "https://www.google.com/maps?q=" + encodeURIComponent(C.lieu.recherche) + "&z=14&hl=fr&output=embed";

/* Cadeaux */
async function copier(texte) {
  try { await navigator.clipboard.writeText(texte); return true; } catch {
    const t = el("textarea", texte); t.className = "vh"; document.body.append(t); t.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {} t.remove(); return ok;
  }
}
C.cadeau.comptes.forEach(c => {
  const d = el("div"), g = el("div"), l = el("div", null, "liens");
  g.append(el("span", c.service + ", au nom de " + c.titulaire), el("strong", c.numero));
  if (/^https:\/\//.test(c.lien)) { const a = el("a", "Payer avec " + c.service, "btn plein"); a.href = c.lien; a.target = "_blank"; a.rel = "noopener noreferrer"; l.append(a); }
  const b = el("button", "Copier le numéro", "btn trait"); b.type = "button"; b.setAttribute("aria-label", "Copier le numéro " + c.service);
  b.addEventListener("click", async () => {
    const ok = await copier(c.numero.replace(/\s/g, ""));
    b.textContent = ok ? "Numéro copié" : "Copie impossible"; mettre("annonce", b.textContent);
    setTimeout(() => { b.textContent = "Copier le numéro"; }, 2500);
  });
  l.append(b); d.append(g, l); $("comptes").append(d);
});

const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Agenda (.ics : iPhone, Android, ordinateur) */
$("agenda").addEventListener("click", () => {
  const f = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, ""), s = t => t.replace(/([\\,;])/g, "\\$1");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitation//FR", "BEGIN:VEVENT", "UID:" + f(debut) + "@invitation", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(debut), "DTEND:" + f(fin), "SUMMARY:" + s("Baptême " + (devoile ? dePrenom : C.secret.agenda)), "LOCATION:" + s(C.programme[0].lieu), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = el("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "bapteme.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});

/* Réponse */
const form = $("formulaire"), CLE = "reponses-" + C.debut + C.noms;
const lire = () => { try { const r = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(r) ? r : []; } catch { return []; } };
let idReponse = null;
const erreur = (champs, id, t) => { mettre(id, t); champs.forEach(c => t ? c.setAttribute("aria-invalid", "true") : c.removeAttribute("aria-invalid")); };
const radios = [...form.elements.vient];
const vientOK = () => form.elements.vient.value !== "";
radios.forEach(r => r.addEventListener("change", () => { $("bloc-nombre").hidden = r.value === "non"; erreur(radios, "err-vient", ""); }));
$("nom").addEventListener("input", () => { if ($("nom").value.trim()) erreur([$("nom")], "err-nom", ""); });
const nouvelId = () => [...crypto.getRandomValues(new Uint8Array(16))].map(o => o.toString(16).padStart(2, "0")).join("");
/* Envoi au tableau en ligne. En cas d'échec, la réponse part par WhatsApp. */
async function envoyer(r) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try {
    const rep = await fetch(C.listeEnLigne, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...r, site_web: $("site_web").value }), signal: c.signal });
    return rep.ok && (await rep.json()).ok === true;
  } catch { return false; } finally { clearTimeout(t); }
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  if ($("envoyer").disabled) return;
  const nom = $("nom").value.trim();
  erreur([$("nom")], "err-nom", nom ? "" : "Écrivez votre nom pour que nous sachions qui répond.");
  erreur(radios, "err-vient", vientOK() ? "" : "Choisissez l'une des deux réponses.");
  if (!nom) return $("nom").focus();
  if (!vientOK()) return radios[0].focus();
  const vient = form.elements.vient.value === "oui";
  const r = { id: idReponse || (idReponse = nouvelId()), nom, vient, nombre: vient ? Number($("nombre").value) : 0, message: $("message").value.trim() };
  let enregistre = false;
  if (C.listeEnLigne) {
    $("envoyer").disabled = true; mettre("envoyer", "Envoi en cours…");
    enregistre = await envoyer(r);
    $("envoyer").disabled = false; mettre("envoyer", "Envoyer ma réponse");
  } else try { localStorage.setItem(CLE, JSON.stringify([...lire().filter(x => x.id !== r.id), r])); } catch {}
  mettre("merci-titre", vient ? "À " + nomJour(debut) + ", " + nom : "Vous nous manquerez, " + nom);
  mettre("merci-texte", enregistre ? "Votre réponse est enregistrée."
    : (C.listeEnLigne ? "L'enregistrement n'a pas fonctionné. " : "Dernière étape. ") + "Envoyez votre réponse sur WhatsApp. Le message est déjà écrit.");
  mettre("merci-wa", enregistre ? "Prévenir aussi sur WhatsApp" : "Envoyer sur WhatsApp");
  $("merci-wa").className = "btn large " + (enregistre ? "trait" : "or");
  $("merci-wa").href = wa(C.whatsapp, (vient ? "Bonjour, c'est " + nom + ". Nous serons au baptême " + dePrenom + ". Nombre de personnes : " + r.nombre + "." : "Bonjour, c'est " + nom + ". Nous ne pourrons pas être au baptême " + dePrenom + ".") + (r.message ? "\n\nMa doua : " + r.message : ""));
  form.hidden = true; $("merci").hidden = false; $("merci").focus();
  $("reponse").scrollIntoView({ behavior: calme ? "auto" : "smooth" });
});
$("modifier").addEventListener("click", () => { form.hidden = false; $("merci").hidden = true; $("nom").focus(); });

/* Broderie : le croissant est cousu point par point, les sept étoiles aussi */
const svg = (tag, attrs, parent) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); parent.append(e); return e; };
const etoile = (cx, cy, R) => Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? R * .7654 : R, t = i * Math.PI / 8; return (i ? "L" : "M") + (cx + r * Math.sin(t)).toFixed(1) + " " + (cy - r * Math.cos(t)).toFixed(1); }).join("") + "Z";
const FILS = ["#ffe08a", "#f7c84b", "#eab02f", "#ffd666", "#d9981c", "#f9cf5c"];
{
  const ciel = $("ciel"), lune = $("lune");
  // Deux fils tiennent le berceau
  const g = svg("linearGradient", { id: "fondu", gradientUnits: "userSpaceOnUse", x1: 0, y1: 0, x2: 0, y2: -330 }, svg("defs", {}, ciel));
  svg("stop", { offset: 0, "stop-color": "#f7c84b" }, g); svg("stop", { offset: 1, "stop-color": "#f7c84b", "stop-opacity": 0 }, g);
  svg("path", { d: "M-38 250L260 -567M1238 250L940 -567", class: "corde", stroke: "url(#fondu)" }, ciel);
  for (let i = 0; i < 7; i++) {
    const t = (-48 + i * 16) * Math.PI / 180, x = 600 + 560 * Math.sin(t), y = 440 - 560 * Math.cos(t);
    svg("path", { d: etoile(x, y, 34), class: "vide" }, ciel);
    const g = svg("g", { class: "cousue" }, ciel); g.style.setProperty("--i", i);
    svg("path", { d: etoile(x, y, 34), fill: "#e2a527" }, g);
    for (let k = 0; k < 16; k++) { const u = k * Math.PI / 8, r = k % 2 ? 26 : 33; svg("path", { d: "M" + x + " " + y + "L" + (x + r * Math.sin(u)) + " " + (y - r * Math.cos(u)), stroke: FILS[k % 6], "stroke-width": 7, "stroke-linecap": "round" }, g); }
  }
  // Sans photo, une grande étoile dort dans le croissant
  if (!C.photos.bebe) { svg("path", { d: etoile(600, 330, 190), fill: "#f7c84b" }, ciel); svg("path", { d: etoile(600, 330, 150), class: "lisere" }, ciel); svg("path", { d: etoile(600, 330, 80), fill: "#006a4e" }, ciel); }
  // Arc extérieur : centre 187, rayon 643. Arc intérieur : centre -145, rayon 750.
  const point = (cy, r, dx) => [600 + dx, cy + Math.sqrt(Math.max(0, r * r - dx * dx))];
  svg("path", { d: "M-40 246A643 643 0 0 0 1240 246A750 750 0 0 1 -40 246Z", class: "fond" }, lune);
  const N = 190;
  for (let i = 0; i <= N; i++) {
    const u = i / N, s = Math.sin((u - .5) * Math.PI), a = point(187, 643, s * 639), b = point(-145, 750, Math.sin((u - .5) * Math.PI * .985) * 639);
    const l = svg("path", { d: "M" + a.map(v => v.toFixed(1)) + "L" + b.map(v => v.toFixed(1)), stroke: FILS[(i * 7 + (i >> 2)) % 6], class: "point", pathLength: 1 }, lune); l.style.setProperty("--u", u.toFixed(3));
  }
  svg("path", { d: "M-40 246A643 643 0 0 0 1240 246", class: "bord" }, lune); svg("path", { d: "M1240 246A750 750 0 0 1 -40 246", class: "bord" }, lune);
  for (let i = -4; i <= 4; i++) { const t = i * 11.5 * Math.PI / 180, x = 600 + 690 * Math.sin(t), y = 24 + 693 * Math.cos(t); svg("path", { d: etoile(x, y, 34 - Math.abs(i) * 4), class: "motif" }, lune); }
}

/* Ouverture : on la passe si le lien mène déjà à une rubrique */
const voile = $("voile"), racine = document.documentElement, reste = [document.querySelector(".tete"), $("contenu"), document.querySelector("footer"), $("barre")];
const fermeture = o => { reste.forEach(e => { e.inert = o; }); racine.classList.toggle("ferme", o); };
function ouvrirInvitation() {
  if (voile.classList.contains("ouvert")) return;
  voile.classList.add("ouvert"); racine.classList.remove("avant"); document.body.classList.add("jour"); fermeture(false);
  setTimeout(() => { voile.hidden = true; }, calme ? 0 : 600);
}
if (location.hash) voile.hidden = true;
else { racine.classList.add("avant"); fermeture(true); $("ouvrir").focus({ preventScroll: true }); }
$("ouvrir").addEventListener("click", ouvrirInvitation);

/* En-tête et barre rapide */
let surAccueil = true, surReponse = false;
const barre = () => $("barre").classList.toggle("visible", !surAccueil && !surReponse);
new IntersectionObserver(es => { surAccueil = es[0].isIntersecting; barre(); }, { rootMargin: "-64px 0px 0px" }).observe($("accueil"));
new IntersectionObserver(es => { surReponse = es[0].isIntersecting; barre(); }, { rootMargin: "0px 0px -20%" }).observe($("reponse"));

const haut = () => document.body.classList.toggle("sur-accueil", scrollY < 40);
haut(); addEventListener("scroll", haut, { passive: true });

/* Mouvement au défilement */
const etapes = [...$("etapes").children], borne = v => Math.min(1, Math.max(0, v));
let prevu = false, attente = [];
const defiler = () => {
  prevu = false;
  const h = innerHeight, y = scrollY, c = $("course").getBoundingClientRect();
  const vus = [];
  if (attente.length) { const fin = y + h >= document.documentElement.scrollHeight - 4; attente.forEach(e => { if (fin || e.getBoundingClientRect().top < h * .88) vus.push(e); }); }
  if (!calme && y < h * 1.2) $("accueil").style.setProperty("--defile", y + "px");
  if (c.top < h && c.bottom > 0) {
    const couche = matchMedia("(min-width: 1101px)").matches;
    const p = couche ? borne((h * .75 - c.top) / (h * .55)) : borne((h * .5 - c.top) / c.height);
    $("course").style.setProperty("--p", p.toFixed(4));
    etapes.forEach((e, i) => { const r = e.getBoundingClientRect(); e.classList.toggle("faite", couche ? p >= i / etapes.length : c.top + p * c.height >= r.top + 10); });
  }
  vus.forEach(e => e.classList.add("la")); if (vus.length) attente = attente.filter(e => !vus.includes(e));
};
const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(defiler); } };
addEventListener("scroll", demander, { passive: true }); addEventListener("resize", demander); addEventListener("load", demander);
if (!calme) {
  const guetter = (choix, classe) => document.querySelectorAll(choix).forEach(e => { e.classList.add(classe); attente.push(e); });
  guetter(".mot h2, .programme h2, .homonyme-texte>*, .lieu h2, .cadeau h2, .reponse h2, #mot, .sept li, .etapes li, .comptes>div, #formulaire>*, .pied>*", "monte"); guetter(".arche", "flotte");
}
defiler();

/* Menu mobile */
const menu = $("menu"), burger = $("burger");
const ouvrir = o => { menu.classList.toggle("ouvert", o); burger.setAttribute("aria-expanded", o); if (o) { $("fermer").focus(); } };
const estOuvert = () => menu.classList.contains("ouvert");
burger.addEventListener("click", () => ouvrir(true));
$("fermer").addEventListener("click", () => { ouvrir(false); burger.focus(); });
menu.addEventListener("click", e => { if (e.target.closest("a")) ouvrir(false); });
document.addEventListener("click", e => { if (estOuvert() && !menu.contains(e.target) && !burger.contains(e.target)) ouvrir(false); });
document.addEventListener("keydown", e => {
  if (!estOuvert()) return;
  if (e.key === "Escape") { ouvrir(false); burger.focus(); }
  if (e.key === "Tab") {
    const f = [...menu.querySelectorAll("button,a:not([hidden])")], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* Rubrique en cours */
const liens = [...menu.querySelectorAll("a")];
const vue = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(l => l.hash === "#" + e.target.id ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current")); }), { rootMargin: "-45% 0px -50%" });
document.querySelectorAll("main section").forEach(s => vue.observe(s));
}
