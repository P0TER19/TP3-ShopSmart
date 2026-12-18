# ShopSmart — frontend React (étape 9)

Frontend Vite + React qui consomme l'API REST `shopsmart-api`.

## Prérequis
- Node.js 22
- Le backend `shopsmart-api` démarré sur http://localhost:8080 (MySQL démarré)
- `CorsConfig` autorise l'origine `http://localhost:5173` sur `/api/**`

## Configuration
Fichier `.env` :

```
VITE_API_URL=http://localhost:8080/api
```

## Lancement
```
cd shopsmart-front
npm install
npm run dev
```
Puis ouvrir http://localhost:5173.

## Vérifications
- Le badge en haut à droite affiche « API : ok ».
- Onglet **Clients** : ajouter un client, puis `SELECT * FROM clients;` dans Workbench.
- Onglet **Commandes** : passer une commande, le stock du produit diminue (onglet Produits).
- Les erreurs du backend (400, 404, 409, 422) s'affichent avec leur message et leurs détails.

## Organisation
- `src/api.js` : seul fichier qui parle au backend (URL lue dans `.env`).
- `src/components/` : un composant par ressource (Clients, Produits, Commandes).
- Aucune règle métier dans le frontend : validation, unicité, stock et transitions de statut sont décidés par le backend.
