# Le Métro — site du bar

Site du bar construit avec Next.js (App Router). Tout le contenu (présentation,
galerie, carte des boissons, infos pratiques) est rendu côté serveur : il est
directement présent dans le HTML renvoyé par le serveur, avant toute
exécution de JavaScript côté client.

## Démarrer en local

```bash
npm install
npm run dev
```

Puis ouvrez [http://localhost:3000](http://localhost:3000) dans votre
navigateur.

## Personnaliser le contenu

Toutes les informations du bar (nom, adresse, horaires, réseaux sociaux,
présentation, carte des boissons, photos de la galerie) sont centralisées
dans [`src/lib/bar-data.ts`](src/lib/bar-data.ts). Modifiez ce fichier pour
adapter le site à votre établissement — le reste du site s'actualise
automatiquement.

- **Adresse** : `barInfo.address` alimente à la fois les infos pratiques et
  la carte Google Maps (`src/components/GoogleMap.tsx`), qui utilise
  l'intégration gratuite de Google Maps (aucune clé d'API requise).
- **Galerie** : remplacez les URLs de démonstration (Unsplash) dans
  `gallery` par vos propres photos (ex. dans `public/` puis `/mes-photos/...`).
- **Carte des boissons** : catégories et prix dans `menu`.
- **Présentation** (foot, karaoké, anniversaires...) : tableau `features`.

## Réservations

Le formulaire de réservation (`src/components/ReservationForm.tsx`) utilise
une Server Action (`src/app/actions.ts`) qui valide les champs côté serveur
et enregistre chaque demande dans `data/reservations.json`
(`src/lib/reservations.ts`).

⚠️ Ce stockage fichier est prévu pour le développement local et la démo. En
production — notamment sur un hébergement serverless (Vercel, etc.) où le
système de fichiers est éphémère et/ou en lecture seule — remplacez-le par une
vraie base de données ou un envoi d'e-mail/notification.

## Stack technique

- [Next.js](https://nextjs.org) (App Router, React Server Components)
- [Tailwind CSS](https://tailwindcss.com)
- TypeScript

## Build de production

```bash
npm run build
npm run start
```
