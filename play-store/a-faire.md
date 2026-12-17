# Avant de publier

## Code : fait sur la branche `feat/play-store`

- La mise à jour par GitHub est retirée : Google Play s'en charge.
- Le workflow « Build Android (AAB + APK) » produit l'AAB à envoyer à Google. Il ne publie plus d'APK sur GitHub.
- La politique de confidentialité est adaptée.

## Bloquant : à faire par toi

1. **Compte développeur Google Play** au nom d'EBENE SERVICES, type **organisation**. Google l'impose aux applications médicales, et la règle de test ci-dessous ne vise que les comptes personnels. Il faut un numéro **D-U-N-S** (gratuit).
2. Si tu as déjà un compte **personnel** créé après le 13 novembre 2023 : Google impose un test fermé avec au moins 12 testeurs pendant 14 jours de suite avant la mise en production.

## Décision à prendre : la clé de signature

À la création de l'application, il faut **fournir notre clé actuelle** (celle des APK GitHub) et ne pas laisser Google en créer une nouvelle. Sinon, les téléphones qui ont déjà l'APK devront désinstaller l'application avant de passer à la version Play Store. Ce choix se fait avant la première mise en production ou en test ouvert.

Avant tout, vérifier que le fichier de clé conservé sur le PC est bien la clé de la version 1.0.53, et en garder une copie ailleurs.

## Ordre conseillé

1. Fusionner la PR (le site et la politique de confidentialité sont mis à jour automatiquement).
2. Lancer le workflow sur `main` et récupérer l'artefact `pharmagarde-aab`. Il est supprimé après 90 jours : garder une copie de l'AAB publié.
3. Créer l'application dans Play Console et fournir la clé de signature actuelle. Comparer l'empreinte SHA-256 affichée avec celle de la version 1.0.53.
4. Remplir la fiche (`fiche.md`) et les questionnaires (`reponses-google.md`).
5. Envoyer l'AAB en test interne. Sur un téléphone qui a la version 1.0.53, installer depuis Play **sans désinstaller** : la langue, la zone et l'accord doivent être conservés. Tester aussi localisation, appel, itinéraire et mode avion.
6. Passer en production.
7. Envoyer le lien Google Play aux utilisateurs actuels. Ne pas publier de nouvel APK sur GitHub.

## Sources Google

- Images : https://support.google.com/googleplay/android-developer/answer/9866151
- Santé : https://support.google.com/googleplay/android-developer/answer/16679511 et https://support.google.com/googleplay/android-developer/answer/14738291
- Type de compte : https://support.google.com/googleplay/android-developer/answer/13634885
- Mises à jour hors Play : https://support.google.com/googleplay/android-developer/answer/16559646
- Sécurité des données : https://support.google.com/googleplay/android-developer/answer/10787469
- Test avec 12 personnes : https://support.google.com/googleplay/android-developer/answer/14151465
- Clé de signature : https://support.google.com/googleplay/android-developer/answer/9842756
- Informations officielles : https://support.google.com/googleplay/android-developer/answer/9514050
