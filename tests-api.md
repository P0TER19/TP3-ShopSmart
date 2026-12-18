# Tests de l'API avec curl (Git Bash)

```bash
BASE=http://localhost:8080/api

## Clients
curl -s $BASE/clients
curl -s $BASE/clients/1
curl -s -i -X POST $BASE/clients -H "Content-Type: application/json" \
  -d '{"nom":"Khelifi","prenom":"Rania","email":"rania.khelifi@mail.com","telephone":"26111222"}'
curl -s -X PUT $BASE/clients/7 -H "Content-Type: application/json" \
  -d '{"nom":"Khelifi","prenom":"Rania","email":"rania.k@mail.com","telephone":"26111222"}'
curl -s -i -X DELETE $BASE/clients/7

## Produits
curl -s $BASE/produits
curl -s "$BASE/produits?categorie=Sport"
curl -s -i -X POST $BASE/produits -H "Content-Type: application/json" \
  -d '{"reference":"SPO-003","nom":"Corde à sauter","description":"Câble acier","prix":12.5,"stock":20,"categorie":"Sport"}'

## Commandes
curl -s $BASE/commandes
curl -s -i -X POST $BASE/commandes -H "Content-Type: application/json" \
  -d '{"clientId":1,"lignes":[{"produitId":3,"quantite":2}]}'
curl -s -X PATCH $BASE/commandes/3/statut -H "Content-Type: application/json" -d '{"statut":"VALIDEE"}'
curl -s -X PATCH $BASE/commandes/3/statut -H "Content-Type: application/json" -d '{"statut":"ANNULEE"}'

## Erreurs attendues (étape 7)
curl -s -X POST $BASE/clients -H "Content-Type: application/json" -d '{"nom":"","prenom":"X","email":"x"}'      # 400
curl -s $BASE/clients/999                                                                                     # 404
curl -s -X POST $BASE/clients -H "Content-Type: application/json" \
  -d '{"nom":"A","prenom":"B","email":"amine.bensalah@mail.com"}'                                             # 409
curl -s -X POST $BASE/commandes -H "Content-Type: application/json" \
  -d '{"clientId":1,"lignes":[{"produitId":3,"quantite":5000}]}'                                              # 422
```
