

# Optimisation SEO et creation du sitemap

## 1. Creer un fichier sitemap.xml

Ajout d'un fichier `public/sitemap.xml` avec toutes les URLs du site :

- `https://cerisetherapie.fr/`
- `https://cerisetherapie.fr/cuisine-therapie`
- `https://cerisetherapie.fr/ateliers-particuliers`
- `https://cerisetherapie.fr/ateliers-entreprises`
- `https://cerisetherapie.fr/ateliers-collectivites`
- `https://cerisetherapie.fr/a-propos`
- `https://cerisetherapie.fr/contact`
- `https://cerisetherapie.fr/faq`
- `https://cerisetherapie.fr/mentions-legales`
- `https://cerisetherapie.fr/confidentialite`

Chaque URL aura une priorite (1.0 pour l'accueil, 0.9 pour les pages principales, 0.7 pour les pages secondaires) et une frequence de modification.

## 2. Mettre a jour robots.txt

Ajouter la reference au sitemap dans `public/robots.txt` :

```
Sitemap: https://cerisetherapie.fr/sitemap.xml
```

## 3. Optimisation SEO par page (balises meta dynamiques)

Actuellement, toutes les pages partagent les memes balises `<title>` et `<meta description>` definies dans `index.html`. Chaque page aura ses propres metadonnees grace a un composant `SEOHead` utilisant `document.title` et des balises meta dynamiques :

| Page | Titre | Description |
|------|-------|-------------|
| Accueil | Cerise Therapie - Ateliers de Cuisine Therapie a Vienne | Description generale |
| Cuisine Therapie | La Cuisine Therapie - Methode de developpement personnel | Description de la methode |
| Particuliers | Ateliers pour Particuliers - Seances individuelles et collectives | Offre particuliers |
| Entreprises | Ateliers Entreprises - Team building et QVCT par la cuisine | Offre entreprises |
| Collectivites | Ateliers Collectivites - Accompagnement par la cuisine | Offre collectivites |
| A propos | Alice Catalot - Praticienne certifiee Cuisine Therapie | Presentation |
| Contact | Contact - Reservez votre atelier | Contact |
| FAQ | Questions frequentes sur la Cuisine Therapie | FAQ |

## 4. Ajouter les donnees structurees JSON-LD

Ajout de Schema.org dans `index.html` pour le referencement enrichi (LocalBusiness, Organization).

## 5. Corriger l'image OpenGraph

L'image OG pointe actuellement vers `lovable.dev/opengraph-image-p98pqg.png` (image generique Lovable). Elle sera remplacee par une image du site (ex: le logo cerise therapie).

## Fichiers concernes

- **Nouveau** : `public/sitemap.xml`
- **Nouveau** : `src/components/SEOHead.tsx` (composant meta dynamique)
- **Modifie** : `public/robots.txt` (ajout sitemap)
- **Modifie** : `index.html` (ajout JSON-LD, correction OG image)
- **Modifie** : Chaque page (`Index.tsx`, `CuisineTherapie.tsx`, etc.) pour integrer `SEOHead`

