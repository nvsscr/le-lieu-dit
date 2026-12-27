/* Textes anglais. Le français est directement dans index.html. */
const EN = {
  title: 'Le Lieu Dit, bistronomic restaurant in Dijon',
  description: 'Bistronomic restaurant in Dijon, in an early 20th-century mansion with a leafy terrace. Local, seasonal produce. 5 rue Parmentier, +33 6 70 21 44 32.',
  skip: 'Skip to content',
  demo: 'Demonstration mock-up, not the official website',
  navLabel: 'Sections', navLieu: 'The house', navCarte: 'Menu', navCuisine: 'The kitchen', navInfos: 'Hours and directions',
  langLabel: 'Language',
  accroche: 'Bistronomic cooking in an old Dijon mansion, on the garden side.',
  reserver: 'Book by phone', voirCarte: 'See the menu',
  lieuTitre: 'Behind the façade, a&nbsp;garden',
  definition: '<b lang="fr">lieu-dit</b> <i>French, n.</i> A small spot on the map, known by its name rather than its address.',
  lieu1: 'The mansion dates from the early 20th century. In fine weather, tables move out to the terrace, among the trees and greenery.',
  lieu2: 'The rest of the year, the dining room takes over, with its warm, welcoming feel.',
  carteTitre: 'The menu', exemple: 'Sample menu',
  carteIntro: 'A menu that changes every week, plus current suggestions, at lunch and dinner.',
  semaine: 'This week’s menu', semaineNote: 'Served at lunch and dinner. Prices are per course.', suggestions: 'Current suggestions', entrees: 'Starters', platsTitre: 'Mains', desserts: 'Desserts',
  carteErreur: 'The menu can’t be displayed right now. Call us on +33&nbsp;6&nbsp;70&nbsp;21&nbsp;44&nbsp;32 and we’ll talk you through it.',
  cuisineTitre: 'The season decides, Jérémy&nbsp;Clerget cooks',
  chefConfirmer: 'Chef’s name to be confirmed',
  cuisine1: 'The chef works with local produce, chosen as the seasons turn. That is why the menu never stays the same for long.',
  cuisine2: 'The spirit is bistronomic: the care of fine dining, with the ease of a bistro.',
  infosTitre: 'Find us', itineraireLong: 'Directions on Google Maps', telIntro: 'To book a table, call us',
  horaires: 'Opening hours', horairesConfirmer: 'Hours to be confirmed',
  lunJeu: 'Monday to Thursday', venSam: 'Friday and Saturday', dimanche: 'Sunday', ferme: 'Closed',
  hSemaine: '12:00 – 14:00<br>19:00 – 22:00', hWeekend: '12:00 – 14:00<br>19:00 – 23:00',
  pratique: 'Good to know',
  pratique1: 'There is a children’s menu, and high chairs are available.',
  pratique2: 'Cards are accepted.',
  pratique3: 'Dining in only: no takeaway, no delivery.',
  mentions: 'Legal notice',
  mentionsTexte: 'To be completed: company name and legal form, registered office, SIRET number, publication director, website host, photo credits.',
  barreLabel: 'Quick access', appeler: 'Call', carteCourt: 'Menu', itineraire: 'Directions',
  altHero: 'The dining room seen between two tall curtains, its doors open to the terrace',
  altTerrasse: 'The terrace under a large tree, in front of the stone façade',
  altSalle: 'A round table laid by the fireplace, in the pale panelled dining room',
  altPlat1: 'A salmon and cream starter on a biscuit base, with lime and flowers',
  altPlat2: 'Roast poultry and vegetables in a plum-coloured bowl',
  altPlat3: 'A pear tartlet with cream and caramel',
  altChef: 'The chef of Le Lieu Dit, smiling, in a burgundy apron',
  altFacade: 'The restaurant entrance: gate, steps and the Le Lieu Dit sign'
};

const $$ = (s) => [...document.querySelectorAll(s)];
const description = document.querySelector('meta[name="description"]');
const FR = { title: document.title, description: description.content };
const attributs = (el) => el.dataset.i18nAttr.split(':');
$$('[data-i18n]').forEach((el) => { FR[el.dataset.i18n] = el.innerHTML; });
$$('[data-i18n-attr]').forEach((el) => { const [nom, cle] = attributs(el); FR[cle] = el.getAttribute(nom); });

let langue = 'fr';
let carte = null;

/* ---------- Carte (menu.json) ---------- */
function ligne(plat) {
  const li = document.createElement('li');
  const ajoute = (classe, texte, parent = li) => {
    if (!texte) return null;
    const span = document.createElement('span');
    span.className = classe;
    span.textContent = texte;
    parent.append(span);
    return span;
  };
  const nom = ajoute('nom', plat[langue] || plat.fr);
  ajoute('prix', (plat.prix || '').replace(' ', '\u00a0'));
  ajoute('detail', plat[langue + '_detail'] || plat.fr_detail);
  if (langue === 'en' && !plat.en && nom) nom.lang = 'fr';
  return li;
}

function afficheCarte() {
  if (!carte) return;
  $$('[data-liste]').forEach((ul) => {
    const plats = ul.dataset.liste.split('.').reduce((o, cle) => o?.[cle], carte) || [];
    ul.replaceChildren(...plats.map(ligne));
    ul.hidden = !plats.length;
  });
  const soir = carte.formule?.supplement_soir;
  $$('[data-prix]').forEach((p) => {
    const prix = carte.formule?.[p.dataset.prix]?.prix;
    const plus = soir && (langue === 'en' ? `+${soir} at dinner` : `+${soir} le soir`);
    p.textContent = [prix, plus].filter(Boolean).join(', ').replaceAll(' €', '\u00a0€');
  });
  document.getElementById('exemple').hidden = carte.exemple === false;
}

fetch('menu.json', { cache: 'no-cache' })
  .then((r) => { if (!r.ok) throw new Error('menu.json : ' + r.status); return r.json(); })
  .then((donnees) => { carte = donnees; afficheCarte(); })
  .catch((e) => {
    console.error('La carte n’a pas pu être lue. Vérifiez menu.json.', e);
    document.getElementById('carte-erreur').hidden = false;
    $$('.service, .semaine, .formule-tete').forEach((el) => { el.hidden = true; });
  });

/* ---------- Langue ---------- */
function changeLangue(nouvelle) {
  langue = nouvelle;
  const t = langue === 'en' ? EN : FR;
  document.documentElement.lang = langue;
  document.title = t.title;
  description.content = t.description;
  $$('[data-i18n]').forEach((el) => { el.innerHTML = t[el.dataset.i18n]; });
  $$('[data-i18n-attr]').forEach((el) => { const [nom, cle] = attributs(el); el.setAttribute(nom, t[cle]); });
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === langue)));
  afficheCarte();
}

$$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  changeLangue(b.dataset.lang);
  const url = new URL(location.href);
  if (langue === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
}));
if (new URLSearchParams(location.search).get('lang') === 'en') changeLangue('en');

/* ---------- Jour en cours, à l'heure de Dijon ---------- */
const jours = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const jour = jours.indexOf(new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Paris' }).format(new Date()));
$$('[data-jours]').forEach((tr) => {
  if (tr.dataset.jours.includes(String(jour))) tr.setAttribute('aria-current', 'date');
});

/* ---------- Tracé des parcelles ---------- */
const cadastre = document.querySelector('.cadastre');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  cadastre.classList.add('a-tracer');
  new IntersectionObserver((entrees, obs) => {
    if (entrees[0].isIntersecting) { cadastre.classList.add('trace'); obs.disconnect(); }
  }, { threshold: 0.12 }).observe(cadastre);
}
