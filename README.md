# Portfolio — Hanae El Aroussi

Portfolio professionnel moderne, responsive et élégant pour Hanae El Aroussi, Développeuse Full Stack Java & JavaScript.

## Aperçu

Design moderne et minimaliste basé sur une palette **bleu / blanc / gris**, avec :

- Une navigation fixe et un menu mobile fluide
- Une section hero avec photo de profil, animation "blob", badges flottants et effet de frappe
- Une section À propos avec informations personnelles et qualités
- Une section Compétences organisée par catégories (Backend, Frontend, BDD, Outils) avec barres de progression animées
- Une section Projets avec cartes interactives (HealthApp + 2 projets complémentaires)
- Une timeline de formation
- Un formulaire de contact avec validation
- Un footer complet avec réseaux sociaux
- Des animations au scroll, des effets hover modernes et un bouton retour en haut

## Stack technique

- **HTML5** sémantique
- **CSS3** (variables, Grid, Flexbox, animations, responsive)
- **JavaScript** vanilla (IntersectionObserver, validation de formulaire, typing effect, mobile menu)
- **Font Awesome 6** pour les icônes
- **Google Fonts** : Poppins + Playfair Display
- **SVG** pour les illustrations (légères et nettes à toutes les résolutions)

## Structure

```
portfolio/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── cv-hanae-el-aroussi.pdf   ← à ajouter (placeholder)
    └── images/
        ├── profile.svg
        ├── about.svg
        ├── project-healthapp.svg
        ├── project-portfolio.svg
        └── project-taskmanager.svg
```

## Lancement

### Option 1 — Ouverture directe

Double-cliquez sur `index.html`. Le site fonctionne sans build, sans serveur.

### Option 2 — Serveur local (recommandé)

Avec Python 3 :

```bash
cd portfolio
python -m http.server 8000
```

Puis ouvrez http://localhost:8000 dans votre navigateur.

Avec Node.js (via npx) :

```bash
npx serve portfolio
```

## Responsive

Le portfolio est optimisé pour :

- Mobile (≥ 320 px)
- Tablette (≥ 768 px)
- Desktop (≥ 1024 px)
- Grands écrans (≥ 1440 px)

## SEO

- Balises meta complètes (description, keywords, OpenGraph, lang="fr")
- Données structurées JSON-LD (schema.org/Person)
- HTML sémantique (header, main, section, article, footer)
- Images avec attributs `alt` descriptifs

## Personnalisation rapide

- **Couleurs** : modifiez les variables CSS en haut de `style.css` (`--primary`, `--accent`, etc.)
- **Liens sociaux** : mettez à jour les URLs dans `index.html` (GitHub, LinkedIn, email)
- **Photo de profil** : remplacez `assets/images/profile.svg` par un portrait réel (idéalement `.webp` ou `.jpg`)
- **CV** : placez votre CV PDF dans `assets/cv-hanae-el-aroussi.pdf`

## Déploiement

### Netlify (drag & drop — le plus simple)

1. Allez sur https://app.netlify.com/drop
2. Glissez-déposez le **dossier `portfolio` complet** (ou son contenu) dans la zone prévue
3. Netlify génère automatiquement une URL du type `https://hanae-portfolio.netlify.app`
4. Vous pouvez renommer le site et connecter un domaine personnalisé dans les paramètres

### Netlify CLI

```bash
npm install -g netlify-cli
cd portfolio
netlify deploy --prod
```

### GitHub Pages

1. Créez un repo GitHub (ex. `hanae-portfolio`)
2. Poussez le contenu du dossier
3. Settings → Pages → Source : `main` branch / root
4. URL : `https://votre-user.github.io/hanae-portfolio`

### Vercel

```bash
npm install -g vercel
cd portfolio
vercel --prod
```

## Fichiers de déploiement inclus

- `netlify.toml` — configuration Netlify (headers de sécurité + cache)
- `_redirects` — fallback SPA
- `.github/workflows/deploy.yml` — déploiement automatique GitHub Pages
- `.nojekyll` — désactive Jekyll sur GitHub Pages

## Déploiement GitHub Pages (repo : `hanaeelaroussi5-beep/ur-fdc-`)

URL finale : **https://hanaeelaroussi5-beep.github.io/ur-fdc-/**

### Étapes

1. Créez le repo `ur-fdc-` sur https://github.com/new (compte `hanaeelaroussi5-beep`)
2. Dans les paramètres du repo → **Pages** → Source : **GitHub Actions**
3. Poussez le contenu du dossier `portfolio/` :
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "feat: portfolio Hanae El Aroussi"
   git branch -M main
   git remote add origin https://github.com/hanaeelaroussi5-beep/ur-fdc-.git
   git push -u origin main
   ```
4. Le workflow `.github/workflows/deploy.yml` se déclenche automatiquement
5. Après ~30s, le site est en ligne sur :
   ```
   https://hanaeelaroussi5-beep.github.io/ur-fdc-/
   ```

> Si vous n'avez pas Git installé localement, vous pouvez uploader les fichiers directement via l'interface web de GitHub (Add file → Upload files).

## Crédits

- Icônes : [Font Awesome](https://fontawesome.com)
- Polices : [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins) & [Playfair Display](https://fonts.google.com/specimen/Playfair+Display)

---

Conçu avec soin pour Hanae El Aroussi.
