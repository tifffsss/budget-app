# Budget — suivi de dépenses en Angular

Application de suivi de dépenses : création de dépenses par catégorie
et visualisation du total par rapport à un budget mensuel.

Projet d'entraînement sur Angular 22 (signals, Signal Forms, PrimeNG, routing, guards, authentification).
Le frontend est codé à la main. 
Le backend a été réalisé avec Claude Code (API REST NestJS qui stocke les données dans un fichier JSON) : [budget-app-backend](https://github.com/tifffsss/budget-app-backend)

<p align="center">
  <img src="docs/screenshot.png" alt="Liste des dépenses avec le total" width="300">
  <img src="docs/screenshot2.png" alt="Formulaire de création de dépense" width="300">
  <img src="docs/screenshot3.png" alt="Liste des catégories" width="300">
</p>

## Fonctionnalités

- Liste, création, modification et suppression de dépenses
- Catégories avec icônes, création réservée aux utilisateurs connectés
- Total des dépenses avec anneau de progression animé en CSS
- Inscription, connexion et déconnexion
- Mode sombre

## Stack technique

- **Angular 22** : composants standalone, signals, `linkedSignal`, `httpResource`, Signal Forms
- **PrimeNG 22** avec un thème Aura personnalisé, PrimeFlex, PrimeIcons
- Routing avec lazy loading, guards (`authGuard`, `guestGuard`) et intercepteur HTTP

## Lancer le projet

Prérequis : Node 22, et le backend lancé sur `http://localhost:3000`.

```bash
npm install
cp src/environments/environment.development.example.ts src/environments/environment.development.ts
npm start
```

Puis ouvrir http://localhost:4200


## Reste à faire

- Page Budget avec l'analyse des dépenses (graphique en barres par catégorie)
- Modifier le budget à ne pas dépasser (2000 € par défaut pour l'instant)
- Filtrer les dépenses par mois
- Améliorer l'UX et le design
- Compléter les tests unitaires