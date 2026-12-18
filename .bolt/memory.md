# Project memory

## Product intent & audience

- Site vitrine one-page (sections ancrées) pour **Atlas Fit Studio**, salle de sport fictive à Marrakech (Guéliz).
- Entièrement en français. Projet de niveau Bac+2 destiné à être présenté — priorité à l'esthétique, la complétude et la propreté du code.
- Sections : Accueil, À propos, Services (Musculation, Fitness, Coaching sportif), Produits (gourde 80 MAD, sac 180 MAD, t-shirt 120 MAD, corde à sauter 60 MAD), Contact (formulaire : nom, e-mail, sujet, message).
- Aucun backend, aucune base de données, aucun paiement. Le bouton « Commander » affiche une confirmation visuelle uniquement.
- Préparé pour déploiement GitHub Pages (chemin de base adapté au nom du dépôt, README avec workflow GitHub Actions).

## Brand personality & voice

- Ton sportif, motivant, professionnel et élégant (« Repousse tes limites, transforme ton potentiel »).
- Valeurs : motivation, discipline, accompagnement, bien-être.
- Éléments fictifs cohérents : adresse à Guéliz, téléphone et e-mail fictifs, horaires affichés.

## Visual design & UX direction

- Palette : bleu marine, noir, blanc, accent orange (CTA, survols, mises en avant).
- Typographies : **Poppins** (titres) + **Inter** (corps).
- Animations légères : scroll reveal, transitions fluides, effets de survol sur les cartes.
- Layout : hero avec grande photo fitness, cartes avec images (services et produits), chiffres clés sur l'accueil.
- Formulaire avec validation visuelle en temps réel (vert/rouge, messages d'erreur, confirmation à l'envoi).
- Navigation fixe avec menu mobile (hamburger) ; ancres fonctionnelles.
- Responsive : desktop, tablette, mobile.
- **Logo officiel fourni par l'utilisateur** (PNG, couleurs bleu marine / orange / blanc) intégré dans l'en-tête à côté du texte « Atlas Fit Studio », dans le footer, et utilisé comme favicon. Il remplace l'icône lucide temporaire ; ne jamais le recréer ou le redessiner.

## Decisions, constraints & rationale

- Stack : Vite + React, Tailwind CSS, lucide-react pour les icônes. Voir `.bolt/prompt` pour les instructions globales (alias `@/`, pas de packages UI supplémentaires).
- Icône « Whistle » inexistante dans lucide-react → remplacée par « ClipboardList » (coaching). Vérifier l'existence des icônes avant usage.
- Prix en MAD, format marocain.
- Code organisé en composants propres (navigation, sections, footer, données centralisées).
- Le logo est stocké comme asset statique avec un chemin basé sur l'URL de déploiement (compatible GitHub Pages en sous-dossier). Intégration vérifiée par build + vérification de types.
- Toute modification du logo ou de l'existant est hors périmètre : ne toucher que ce qui est demandé.

## Open questions & assumptions

- Coordonnées (adresse, téléphone, e-mail) fictives, à remplacer si le projet devient réel.
- Bouton « Commander » purement visuel ; pas de panier ni de vraie commande demandée.
- Le nom du dépôt GitHub final devra correspondre au chemin de base configuré pour GitHub Pages.
- Format source du logo : seul le PNG fourni est utilisé ; aucune version SVG ou déclinaison alternative n'existe à ce jour.