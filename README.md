# Portfolio — DANDOU Jenovi

Portfolio personnel de **DANDOU Jenovi**, technicien Systèmes & Réseaux à Brazzaville
(Congo) : administration systèmes, réseaux, cybersécurité, supervision et support IT.

Site statique, **bilingue FR/EN**, sans framework ni build : HTML, CSS et JavaScript vanilla.
Thème **terminal / cyber dark** : fond `#05070b`, panneaux sombres translucides, accents
vert menthe `#3ef2a0` et cyan `#38d9ff`, typographie Space Grotesk + JetBrains Mono
auto-hébergées, grille subtile et halos radiaux, et un rendu 3D Blender original en pièce
maîtresse du héros.

**En ligne :** https://jenov-i.github.io

---

## Aperçu

- **Héros terminal** : nom `DANDOU Jenovi`, rôle typé, rendu 3D isométrique du lab
  (`blender/hero_scene.py` → `assets/img/hero.webp`) dans un panneau `lab.render — blender / cycles`,
  et 4 chiffres clés (35 labs, 12 domaines, 180 captures, 250 journaux).
- **Bascule FR / EN** instantanée, mémorisée dans `localStorage` (`jd-lang`).
- **Le lab** : 6 dossiers phares illustrés + catalogue filtrable et cherchable des **35 labs**
  publiés dans [`jenov-i/sysadmin-lab`](https://github.com/jenov-i/sysadmin-lab).
- **Hors lab** : 15 projets filtrables par domaine (réseaux, systèmes, sécurité, dev & services),
  modale détaillée (contexte, missions, résultat, stack, liens).
- **Méthode** : panneau terminal avec les 4 étapes de travail et 4 compteurs vérifiables.
- **Profil** : portrait, fiche `whoami.txt` et liens CV / GitHub / dépôt du lab.
- **Parcours** : expérience, formation, certifications avec liens vers le diplôme et le certificat PDF.
- **Contact** : coordonnées, copie en un clic avec toast, CV PDF téléchargeable.
- **Mentions légales & confidentialité** dans une modale accessible (aucun cookie, aucun tracker).
- Responsive (390 → 1440), accessible (navigation clavier, focus visible, skip link,
  `aria-*`, `prefers-reduced-motion`), SEO + Open Graph + JSON-LD `Person`.

## Lancer en local

Aucune dépendance, aucun build. Un simple serveur statique suffit :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
.
├── index.html                  # structure et contenu statique (FR par défaut)
├── assets/
│   ├── css/styles.css          # thème complet, responsive, reduced-motion
│   ├── js/
│   │   ├── i18n.js             # dictionnaire FR/EN (232 clés, parité vérifiée)
│   │   ├── data.js             # LAB_CATS, LABS (35), DOSSIERS (6), PROJECTS (15)
│   │   └── main.js             # langue, catalogue, filtres, modales, copie, menus, reveal
│   ├── fonts/                  # Space Grotesk variable + JetBrains Mono variable (woff2, latin)
│   ├── img/
│   │   ├── hero.webp           # rendu 3D Blender du lab miniature (1100×1100)
│   │   ├── labs/               # 6 visuels des dossiers phares (schémas / captures réels)
│   │   ├── photo.jpg           # portrait
│   │   ├── og-image.jpg        # image de partage 1200×630
│   │   └── favicon.svg
│   ├── cv/CV_Jenovi_Dandou.pdf # CV téléchargeable
│   └── docs/                   # diplôme et certificat PDF (preuves)
├── blender/
│   └── hero_scene.py           # scène Blender (Cycles) du rendu du héros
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

- `LABS` : les 35 labs (`slug`, `cat`, `date`, `title: {fr, en}`). Le lien pointe vers
  `https://github.com/jenov-i/sysadmin-lab/tree/main/<slug>`.
- `LAB_CATS` : les 12 catégories du catalogue.
- `DOSSIERS` : les 6 dossiers phares (métadonnées + preuve chiffrée).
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

Ajouter ou retirer un projet met automatiquement à jour la grille et la fiche modale.

### Textes de l'interface (`assets/js/i18n.js`)

Les libellés sont dans `assets/js/i18n.js`, sous les clés `fr` et `en`.
Dans `index.html`, un élément se traduit avec :

```html
<h2 data-i18n="profil.title">Derrière le terminal.</h2>
```

Attributs disponibles : `data-i18n` (texte), `data-i18n-html` (HTML), `data-i18n-placeholder`
et `data-i18n-aria` (attributs `placeholder` et `aria-label`).

### Rendu 3D (`blender/hero_scene.py`)

```bash
blender -b -P blender/hero_scene.py -- /tmp/hero.png 1500 160
cwebp -q 82 /tmp/hero.png -o assets/img/hero.webp
```

La scène utilise Cycles CPU sans débruitage (build sans OpenImageDenoise), caméra
orthographique, fond transparent et shadow catcher.

### CV et photo

- Remplacer `assets/cv/CV_Jenovi_Dandou.pdf` (même nom) pour mettre le CV à jour.
- Remplacer `assets/img/photo.jpg` par un portrait carré (idéalement 760×760).

## Déploiement GitHub Pages

Le site est servi depuis la racine du dépôt `jenov-i/jenov-i.github.io` (branche `main`).

```bash
git add -A
git commit -m "…"
git push origin main
```

Le fichier `.nojekyll` évite le traitement Jekyll et permet de servir tous les fichiers.

## Notes techniques

- Aucune dépendance npm, aucun build : modifier un fichier puis pousser suffit.
- **Après une modification**, incrémenter le numéro de version dans `index.html`
  (`?v=…` sur `styles.css`, `i18n.js`, `data.js`, `main.js`) et dans
  `labs/netcalc/index.html` (`netcalc.css`, `netcalc.js`) pour forcer le rechargement
  des assets chez les visiteurs.
- Polices auto-hébergées (aucune requête Google Fonts) : Space Grotesk variable + JetBrains Mono variable.
- Poids mesurés : ~345 Ko gzip au premier chargement (HTML ~11 Ko, CSS ~10 Ko, JS ~28 Ko,
  polices ~55 Ko, rendu 3D ~243 Ko). Les visuels des dossiers et le portrait sont en `loading="lazy"`.
- Aucun cookie, aucun outil de mesure d'audience : la langue est mémorisée localement.

---

© 2026 DANDOU Jenovi — Brazzaville, Congo.
