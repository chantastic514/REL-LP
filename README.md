# RestoEnLigne · Landing page V5.3

Version de révision basée sur l’archive V5.2. Le site est statique et utilise des chemins relatifs pour fonctionner à la racine ou dans un sous-répertoire GitHub Pages.

## Prévisualiser

Extrayez l’archive et servez son contenu avec un serveur statique. Par exemple, lancez `python3 -m http.server 8000` dans le dossier extrait, puis ouvrez `http://localhost:8000/`. La racine redirige vers le français. Les pages de services se trouvent sous `fr/` et `en/`. Le tableur et les fichiers JSON fournis avec la V5 sont conservés comme références éditoriales. Les textes affichés sont dans le HTML.

## Relier les formulaires et le calendrier

Dans `assets/site-config.js` :

- `bookingUrl` est le lien public Microsoft Bookings. Ajoutez `bookingEmbedUrl` si Microsoft fournit une URL intégrable. Le lien public demeure visible quand le calendrier s’ouvre.
- `leadEndpoint` est une URL HTTPS publique qui accepte un POST JSON avec les clés `language`, `first`, `email`, `restaurant`, `phone`, `need` et `message`. Le service doit valider les entrées, accepter l’origine du site si elle est différente et retourner un statut 2xx uniquement après avoir accepté la demande. Gardez les clés du CRM côté serveur.
- Sans point de collecte, le formulaire permet de copier la demande et d’ouvrir la page de contact officielle. Le calendrier propose alors de passer par le formulaire avec le sujet « Demander un appel de 15 minutes ».

## Mise en ligne

- Validez le nombre de restaurants répertoriés auprès de REL. Le chiffre de 26 000+ provient de la V5.2 et de l’audit. La métrique de visiteurs quotidiens est omise en attendant une définition.
- Les prix mensuels et annuels correspondent aux tarifs communiqués. Le prix de Le Tout Garni est sur devis. Confirmez les tarifs, le contenu de l’accompagnement annuel et les niveaux de soutien avant publication.
- Faites valider les parcours de réservation et d’envoi avec les intégrations réelles. Les exemples de fiche, de site et d’emploi ouvrent des pages publiques. Vérifiez périodiquement que l’offre d’emploi est encore disponible.
- Gardez `noindex` pour la révision. Au lancement, retirez les directives `noindex` et renseignez les URL absolues définitives des balises `canonical` et `hreflang` pour chaque page.
- Pour GitHub Pages, copiez `index.html`, `assets/`, `fr/` et `en/` à la racine de la source de publication. L’archive n’inclut aucun état de dépôt ni identifiant de déploiement.
