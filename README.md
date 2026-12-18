# TP ShopSmart — API REST Spring Boot + frontend React

Architecture logicielle · Chapitre 3. Monolithe en couches (Controller → Service → Repository → MySQL)
exposant une API REST sur `/api/clients`, `/api/produits`, `/api/commandes`, consommée par un frontend React.

## Contenu du dépôt

| Dossier | Contenu |
|---|---|
| `shopsmart-api/` | Backend Spring Boot (Java 21, Maven) — étapes 1 à 9 |
| `shopsmart-front/` | Frontend React (Vite) — étape 9 |
| `db/shopsmart.sql` | Script de création de la base et données de démonstration (étape 2) |
| `docs/` | Énoncé, compte rendu (`Compte_Rendu_TP_ShopSmart.docx`) et captures d'écran |
| `tests-api.md` | Commandes curl de test (annexe B) |

## Lancement

1. **Base** : exécuter `db/shopsmart.sql` avec le compte root (MySQL 8, port 3306).
2. **Backend** :
   ```
   cd shopsmart-api
   ./mvnw spring-boot:run
   ```
   API sur http://localhost:8080/api, Swagger UI sur http://localhost:8080/swagger-ui.html
3. **Frontend** :
   ```
   cd shopsmart-front
   npm install
   npm run dev
   ```
   Ouvrir http://localhost:5173 (le badge doit afficher « API : ok »).
