# Portfolio — DANDOU Jenovi

Portfolio personnel de **DANDOU Jenovi**, technicien Systèmes & Réseaux à Brazzaville
(Congo) : administration systèmes, réseaux, cybersécurité, supervision et support IT.

Site statique, **bilingue FR/EN**, sans framework ni build : HTML, CSS et JavaScript vanilla.
Interface **app sombre plein écran** organisée en pages (`#home`, `#about`, `#lab`, `#projects`,
`#experience`, `#contact`), fond noir chaud `#0a0705`, accent orange `#ff6a1f` / ambre `#ffb347`,
typographie **Sora** + **JetBrains Mono** auto-hébergées. Aucune image sur la page
(hors favicon et image de partage), aucun canvas ni rendu 3D.

**En ligne :** https://jenov-i.github.io/portfolio-dandou/

---

## Aperçu

- **Navigation par pages** : header fixe avec onglets actifs, menu burger sur mobile,
  routeur par hash (`#home`, `#about`, `#lab`, `#projects`, `#experience`, `#contact` ;
  alias `#top`, `#skills`, `#journey`).
- **Héros** : nom `DANDOU Jenovi`, ligne de rôle mono, 3 boutons, liens sociaux,
  **terminal à onglets** (`Session lab` / `whoami.txt`) et barre de 2 chiffres clés
  (35 labs, 12 domaines) animés au premier affichage.
- **À propos** : parcours en deux paragraphes, tags, actions (CV, GitHub, dépôt du lab),
  4 cartes d'expertise et section **Stack technique** (5 cartes de compétences).
- **Le lab** : catalogue filtrable (12 catégories) et cherchable des **35 labs**
  publiés dans [`jenov-i/sysadmin-lab`](https://github.com/jenov-i/sysadmin-lab).
  Chaque lab ouvre une **fiche modale** (contexte, ce qui a été fait, résultat, stack)
  avec un lien vers le dépôt GitHub, suivi de la section **Méthode** (4 étapes, 2 compteurs vérifiables).
- **Projets** : 15 projets filtrables par domaine (tous 15, sécurité 5, réseaux 3,
  systèmes 4, dev & services 3), modale détaillée (contexte, missions, résultat, stack, liens).
- **Parcours** : 4 cartes focus, timelines Expérience / Formation, 3 cartes certifications
  avec liens vers le diplôme et le certificat PDF.
- **Contact** : cartes e-mail / téléphone / LinkedIn / GitHub, copie en un clic avec toast,
  formulaire en carte (ouvre le client mail, aucun backend).
- **Bascule FR / EN** instantanée, mémorisée dans `localStorage` (`jd-lang`).
- **Mode clair / sombre** : bouton dans le header, thème mémorisé (`jd-theme`), sinon
  suit `prefers-color-scheme` ; script inline dans `<head>` pour éviter tout flash,
  `color-scheme` et `theme-color` mis à jour, palette papier chaud à contrastes AA.
- **Glitch léger** : sur les grands titres orange (`.grad` des titres de héros, pages et
  sections) uniquement, deux calques décalés et brièvement clippés ; désactivé en
  `prefers-reduced-motion`.
- **Curseur personnalisé** : point orange + anneau retardé, états lien / texte / clic ;
  désactivé sur tactile et en `prefers-reduced-motion`.
- **Footer complet sur 5 pages** (absent de la page Contact) : marque + tagline,
  colonnes Naviguer / Références / Réseaux (GitHub, LinkedIn, e-mail, téléphone),
  ligne © + `portfolio.dandou`.
- **Mentions légales & confidentialité** dans une modale accessible (aucun cookie, aucun tracker).
- Responsive (390 → 1440), accessible (navigation clavier, focus visible, skip link,
  `aria-*`, `inert`, `prefers-reduced-motion`), SEO + Open Graph + JSON-LD `Person`,
  favicon orange en SVG + PNG 16/32 + `apple-touch-icon` + `favicon.ico`.

## Lancer en local

Aucune dépendance, aucun build. Un simple serveur statique suffit :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
.
├── index.html                  # les 6 pages, header, footer, modales, contenu statique (FR par défaut)
├── favicon.ico                 # repli favicon (16/32/48)
├── assets/
│   ├── css/styles.css          # thèmes sombre/clair (variables), pages plein écran, glitch, curseur,
│   │                           # footer, responsive, reduced-motion
│   ├── js/
│   │   ├── i18n.js             # dictionnaire FR/EN (221 clés, parité vérifiée)
│   │   ├── data.js             # LAB_CATS (12), LABS (35 avec fiches FR/EN), PROJECTS (15)
│   │   └── main.js             # routeur par hash, onglets terminal, langue, thème, glitch,
│   │                           # curseur, catalogue, filtres, modales, copie, formulaire, menu, compteurs
│   ├── fonts/                  # Sora variable (100–800) + JetBrains Mono variable (400–700)
│   ├── img/
│   │   ├── favicon.svg         # favicon orange (tracés « JD », indépendant des polices)
│   │   ├── favicon-32.png, favicon-16.png, favicon-256.png
│   │   ├── apple-touch-icon.png # icône iOS 180×180
│   │   ├── og-image.jpg        # image de partage 1200×630
│   │   ├── hero.webp           # ancien rendu 3D (conservé, non référencé)
│   │   ├── photo.jpg           # ancien portrait (conservé, non référencé)
│   │   └── labs/               # anciennes captures de dossiers (conservées, non référencées)
│   ├── cv/CV_Jenovi_Dandou.pdf # CV téléchargeable
│   └── docs/                   # diplôme et certificat PDF (preuves)
├── blender/
│   └── hero_scene.py           # ancienne scène Blender (conservée, non utilisée par la page)
├── labs/
│   └── netcalc/                # démo autonome : CIDR + VLSM + convertisseurs
│       ├── index.html
│       ├── netcalc.css
│       └── netcalc.js
├── .nojekyll                   # indispensable pour GitHub Pages
└── README.md
```

## Modifier le contenu

### Données (`assets/js/data.js`)

- `LABS` : les 35 labs (`slug`, `cat`, `date`, `level`, `title`, `tagline`, `context`,
  `bullets`, `result`, `stack`). La fiche modale affiche ces champs et propose le lien
  `https://github.com/jenov-i/sysadmin-lab/tree/main/<slug>`.
- `LAB_CATS` : les 12 catégories du catalogue.
- `PROJECTS` : les 15 projets. Chaque projet suit ce schéma :

```js
{
  id: "mon-projet",
  year: "2026",
  cat: "sec",              // sec | net | sys | dev
  title:   { fr: "…", en: "…" },
  tagline: { fr: "…", en: "…" },
  context: { fr: "…", en: "…" },
  bullets: { fr: ["…"], en: ["…"] },
  result:  { fr: "…", en: "…" },
  stack: ["pfSense", "Zabbix"],
  repo: "https://github.com/jenov-i/…", // optionnel
  demo: "labs/netcalc/"                 // optionnel
}
```

Ajouter ou retirer un projet met automatiquement à jour la grille, la fiche modale et les
compteurs des filtres. Pour une nouvelle page, ajouter une `<section class="page" data-page="…">`
dans `index.html`, un lien dans `#nav` et l'identifiant dans `PAGES` (`assets/js/main.js`).

### Textes de l'interface (`assets/js/i18n.js`)

Les libellés sont dans `assets/js/i18n.js`, sous les clés `fr` et `en` (même nombre de clés
dans les deux langues). Dans `index.html`, un élément se traduit avec :

```html
<h2 data-i18n="about.titleA">Derrière</h2>
```

Attributs disponibles : `data-i18n` (texte), `data-i18n-html` (HTML), `data-i18n-placeholder`
et `data-i18n-aria` (attributs `placeholder` et `aria-label`).

### CV

- Remplacer `assets/cv/CV_Jenovi_Dandou.pdf` (même nom) pour mettre le CV à jour.

## Déploiement GitHub Pages

Le site est servi depuis la racine du dépôt `jenov-i/portfolio-dandou` (branche `main`),
à l’adresse https://jenov-i.github.io/portfolio-dandou/.

```bash
git add -A
git commit -m "…"
git push origin main
```

Le fichier `.nojekyll` évite le traitement Jekyll et permet de servir tous les fichiers.

## Notes techniques

- Aucune dépendance npm, aucun build : modifier un fichier puis pousser suffit.
- **Après une modification**, incrémenter le numéro de version dans `index.html`
  (`?v=…` sur `styles.css`, `i18n.js`, `data.js`, `main.js`, les favicons et `og-image.jpg`) et dans
  `labs/netcalc/index.html` (`netcalc.css`, `netcalc.js`) pour forcer le rechargement
  des assets chez les visiteurs.
- Polices auto-hébergées (aucune requête Google Fonts) : Sora variable + JetBrains Mono variable,
  préchargées via `<link rel="preload">`.
- Poids mesurés au premier chargement : ~113 Ko gzip au total (HTML ~11 Ko, CSS ~8 Ko,
  JS ~28 Ko dont données et i18n, polices ~65 Ko, favicons ~2 Ko).
- Aucun cookie, aucun outil de mesure d'audience : la langue (`jd-lang`) et le thème
  (`jd-theme`) sont mémorisés localement.
- Aucune image chargée par la page en dehors du favicon ; l'image Open Graph n'est
  récupérée que par les réseaux sociaux.

---

© 2026 DANDOU Jenovi — Brazzaville, Congo.
