# Journal de l’IA

Une entrée chaque fois que tu te sers d’une IA : la date et l’étape, l’outil, ta demande, ce que tu as gardé, modifié ou rejeté, et ce que tu as appris. Si tu n’as utilisé aucune IA, écris-le.
## Le journal 

### 15 décembre 2026 — Majuscules des étiquettes

- **Outil :** Claude.
- **Ma demande :** je voulais les étiquettes en majuscules, comme dans ma maquette Figma.
- **Ce que j'ai gardé :** `text-transform: uppercase` dans le CSS. Ce n'est pas dans le cours. C'est l'IA qui m'a donné cette idée.
- **Ce que j'ai rejeté :** écrire les majuscules directement dans le HTML.


### 29 décembre 2026 — Voyant rouge du logo

- **Outil :** Claude.
- **Ma demande :** je voulais que le voyant rouge clignote sur mon site.
- **Ce que j'ai gardé :** Claude m'a proposé `infinite alternate` dans le CSS, parce que je n'ai pas trouvé de solution dans le cours.
- **Ce que j'ai modifié :** Claude proposait 4 secondes de clignotement. Moi, j'ai choisi un clignotement permanent.
- **Ce que j'ai appris :** avec `prefers-reduced-motion`, le voyant ne clignote plus si la personne a réduit les animations sur son appareil.

### 30 décembre 2026 — Mots français dans les pages en anglais

- **Outil :** Claude.
- **Ma demande :** je voulais les pages en anglais, une par une, comme les pages en français.
- **Ce que j'ai gardé :** Claude a écrit le HTML des pages en anglais à partir de ma maquette. Il m'a aussi proposé de mettre `lang="fr"` sur les mots français, par exemple `<span lang="fr">Veille</span>`. Dans le cours, j'ai vu `lang` seulement pour toute la page.
- **Ce que j'ai appris :** on peut mettre des mots d'une autre langue dans une page, en expliquant leur sens, pour que la personne ne soit pas perdue.

### 1er janvier 2027 — Images de l'accueil

- **Outil :** Claude.
- **Ma demande :** je voulais que les robots soient placés comme dans ma maquette Figma.
- **Ce que j'ai gardé :** Claude m'a proposé une valeur négative (`left: -5.375rem`) pour faire sortir l'image du bord de l'écran, et `overflow: hidden` pour cacher le reste. La valeur négative n'est pas dans le cours.
- **Ce que j'ai rejeté :** couper toute l'image.

### 1er janvier 2027 — Pied de page en anglais

- **Outil :** Claude.
- **Ma demande :** je voulais remplacer la phrase sur le département MMi dans le pied de page de toutes les autres pages en anglais.
- **Ce que j'ai gardé :** j'ai vu que la ville était écrite deux fois dans la phrase en anglais. J'ai corrigé la phrase sur la page d'accueil, et Claude l'a remplacée sur les 11 autres pages.

### 2 janvier 2027 — Sélecteur de langue

- **Outil :** Claude.
- **Ma demande :** je voulais le sélecteur FR/EN comme dans ma maquette Figma. Je ne savais pas comment le faire.
- **Ce que j'ai gardé :** Claude a proposé la solution et le code : deux `<span>` dans le lien, un pour la capsule et un pour la langue de la page.
- **Ce que j'ai appris :** avec `<span>` et une classe, je peux donner un style à un seul élément du texte, par exemple seulement « FR ».

### 2 janvier 2027 — Haut sombre de la page Le Robot

- **Outil :** Claude.
- **Ma demande :** je voulais le style de la page Le Robot, comme dans ma maquette Figma.
- **Ce que j'ai gardé :** Claude a proposé de changer un peu le HTML : une `<div class="bandeau">` autour de l'étiquette et du titre. C'est le même bloc que dans mes articles, donc le fond sombre marche sans nouveau CSS.
- **Ce que j'ai appris :** une `<div>` regroupe plusieurs éléments, et je peux leur donner un seul fond.


