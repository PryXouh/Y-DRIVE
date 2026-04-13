# YnovRide — Application React Native

Application de covoiturage pour le BDE Ynov Campus Mont-Saint-Aignan.

## Structure du projet

```
YnovRide/
├── app/
│   ├── _layout.tsx        # Configuration de la navigation
│   ├── index.tsx          # Écran d'accueil (liste des trajets)
│   ├── events.tsx         # Événements BDE + trajets associés
│   ├── new-trip.tsx       # Formulaire pour proposer un trajet
│   └── profile.tsx        # Profil utilisateur
├── components/
│   ├── Avatar.tsx          # Composant avatar réutilisable
│   ├── EventCard.tsx       # Carte d'événement BDE
│   └── TripCard.tsx        # Carte de trajet
└── constants/
    ├── theme.ts            # Couleurs, typographie, espacements
    └── data.ts             # Données de démonstration
```

## Lancer le projet

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer Expo (scanner le QR code avec Expo Go)
npx expo start

# 3. Ouvrir sur Android
npx expo start --android

# 4. Ouvrir sur iOS (Mac requis)
npx expo start --ios

# 5. Ouvrir sur le web
npx expo start --web
```

## Design

- **Thème** : Dark mode natif, inspiré des apps de mobilité modernes
- **Couleurs principales** : Navy (#0D0E1A), Violet (#7C6AF5)
- **Surfaces** : 3 niveaux de profondeur pour la hiérarchie visuelle

## Prochaines étapes

1. Connecter Supabase (voir guide complet)
2. Ajouter l'authentification @ynov.com
3. Remplacer les données mock par de vraies requêtes
4. Ajouter les notifications push (expo-notifications)
5. Intégrer une carte (react-native-maps)
