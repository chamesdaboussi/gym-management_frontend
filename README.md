# Gym Fitness — DS2 Angular / Member

Projet individuel de gestion des membres, connecté au backend Spring Boot du DS1 (`/api/members`, port 8081). Angular 20.3, application standalone sans SSR.

## Démarrage
1. Démarrer MySQL et Spring Boot, vérifier http://localhost:8081/api/members.
2. Dans le dossier du ZIP décompressé : `npm install`, puis `npm start`.
3. Ouvrir http://localhost:4200/members. Le proxy redirige `/api/**` vers Spring Boot.
4. `npm run build` compile le projet. `npm test -- --watch=false` lance les tests unitaires (Vitest, intégration expérimentale Angular 20).

## Routes
- `/members` liste et recherche
- `/members/add` ajout
- `/members/edit/:id` modification
- `/members/:id` détails

## DS2
Interpolation, property/event/two-way binding, @if/@for/ngClass, @Input/@Output/EventEmitter, pipe uppercase et memberAge, ngOnInit, formulaires réactifs et validation, HttpClient CRUD et erreurs HTTP. Le backend renvoie un texte pour DELETE, et peut renvoyer 500 au lieu de 404 si une ressource est absente. Les erreurs sont affichées sans prétendre que l'opération a réussi.

## Image
Le fichier `public/images/gym.svg` est une illustration intégrée. Pour une photo, placer `gym.jpg` dans ce même dossier et remplacer `/images/gym.svg` dans `member-form.html`, `member-list.css` et `member-detail.css` par `/images/gym.jpg`.

## Projet existant
Ne pas mélanger les anciens noms de fichiers. Copier les fichiers `src/app` correspondants, `src/styles.css`, `public/images` et `proxy.conf.json`. Conserver la configuration Angular générée de votre projet si sa version diffère; pour démarrer: `ng serve --proxy-config proxy.conf.json`. Si votre projet a SSR activé, utiliser le ZIP autonome sans SSR pour éviter les appels API côté serveur, ou configurer le SSR séparément. Ajouter l'enseignant comme collaborateur GitHub et conserver ce README.

Les tests et la compilation doivent être exécutés localement avant remise. Aucun changement du backend n'est nécessaire.
