# Réponses aux questionnaires de Google

Établies d'après le code de l'application au 17 décembre 2026. À relire si le code change.
Les intitulés exacts peuvent varier un peu dans Play Console.

## 1. Sécurité des données

### Questions générales

| Question | Réponse |
|---|---|
| L'application collecte-t-elle ou partage-t-elle des données ? | Oui |
| Données chiffrées pendant le transfert ? | Oui (HTTPS) |
| Création de compte possible ? | Non |
| L'utilisateur peut-il demander la suppression de ses données ? | Oui, par e-mail (politique de confidentialité, point 9) |

### Données à cocher

Pour chaque ligne : **collectée : oui ; partagée : non ; facultative : oui**.

| Type Google | Ce que fait l'application | Finalité |
|---|---|---|
| Position exacte | Envoyée seulement si la personne appuie sur « utiliser ma position » dans un signalement | Fonctionnement de l'application |
| Position approximative | Après « Utiliser ma position », la zone déduite est envoyée pour charger la liste, et la carte télécharge les fonds du secteur | Fonctionnement de l'application |
| Autre contenu généré par l'utilisateur | Texte libre d'un signalement | Fonctionnement de l'application |
| Historique des recherches dans l'application | Lieu cherché sur la carte, envoyé à Nominatim (OpenStreetMap) | Fonctionnement de l'application |
| Interactions avec l'application | Appels, itinéraires, ouvertures ; après accord seulement | Analyse |
| Identifiants de l'appareil ou autres | Identifiant aléatoire ; après accord seulement | Analyse |

« Traitement éphémère » : répondre **non** partout.

**Pourquoi « partagée : non ».** Google exclut du partage les prestataires et les envois que la personne déclenche elle-même en s'y attendant. Supabase est un prestataire. La carte et la recherche de lieu (OpenStreetMap) sont déclenchées par la personne. C'est notre lecture de la règle, pas une confirmation de Google. Pour une réponse plus prudente, déclarer « partagée : oui » pour la position approximative et les recherches.

### À ne pas cocher

Nom, e-mail, téléphone, santé, finances, messages, photos, contacts, journaux de plantage, identifiant publicitaire : l'application publique ne les envoie pas.

La page Médicaments existe dans le code, mais aucun menu n'y mène. Si tu la rends visible, il faudra revoir la description, ce tableau et la déclaration santé.

## 2. Application de santé

- Catégorie à cocher : **Gestion des médicaments et des traitements** (*Medication and Treatment Management*). C'est la seule dont la définition cite les services de pharmacie.
- Application de dispositif médical : **non**.
- Le texte « n'est pas un dispositif médical » exigé par Google figure déjà dans la description.

## 3. Autres déclarations

| Formulaire | Réponse |
|---|---|
| Publicités | Non |
| Identifiant publicitaire | Non utilisé |
| Accès à l'application | Tout est accessible sans connexion |
| Application gouvernementale | Non |
| Application d'actualités | Non |
| Fonctions financières | Aucune |
| Public cible | 18 ans et plus |
| Localisation en arrière-plan | Non (seulement quand l'application est ouverte) |

## 4. Classification du contenu

- Catégorie : application utilitaire, de référence ou autre (ni jeu, ni réseau social).
- Violence, peur, sexualité, langage grossier, jeux d'argent : **non**.
- Drogues, alcool, tabac : **non** (aucune vente ni promotion de produit).
- Échanges entre utilisateurs ou contenu visible par les autres : **non**. Les signalements ne vont qu'à l'équipe.
- Partage de la position avec d'autres utilisateurs : **non**.
- Achats : **non**.
