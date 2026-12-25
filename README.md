# Sesh · Apprendre les hiéroglyphes

Sesh est une application web en français pour apprendre à lire les hiéroglyphes égyptiens. Le parcours va de l’orientation des signes à une première analyse de textes en moyen égyptien.

## Démarrage

Avec Node.js 20 ou plus récent, depuis la racine du dépôt, lancez la commande suivante.

```sh
npm start
```

Ouvrez [Sesh sur votre ordinateur](http://127.0.0.1:8080/). La variable d’environnement `PORT` permet de choisir un autre port. Le serveur local n’écoute que sur l’interface de boucle locale. Il n’y a aucune dépendance à installer.

Pour héberger l’application sur un autre serveur statique, servez le contenu de `dist/`. Les chemins sont relatifs. Les modules JavaScript doivent être servis en HTTP ou HTTPS. Le dépôt ne contient aucun service d’authentification.

## Parcours

| Niveau | Objectif |
| --- | --- |
| Débutant | Trouver le sens de lecture, identifier les fonctions des signes, translittérer ses premiers mots et compter. |
| Intermédiaire | Lire les bilitères et trilitères, les compléments phonétiques, les déterminatifs et les noms royaux. |
| Avancé | Analyser des groupes nominaux, des pronoms suffixes et des propositions simples, puis distinguer actions accomplies et actions en cours. |
| Approfondi | Lire le nom de couronnement de Thoutmosis III et décomposer une formule d’offrande à Osiris. |

Chaque niveau contient six leçons accessibles librement. Chaque leçon propose quatre exercices corrigés, dont une reconstitution. Trois bonnes réponses valident la leçon. Le meilleur score et les tentatives en cours sont conservés.

Le dictionnaire de 77 signes renvoie aux codes de Gardiner. Les signes d’un exemple de cours ouvrent leur fiche. Les favoris servent à composer des séances personnalisées. L’entraînement libre comprend la reconnaissance, la saisie des consonnes avec signes diacritiques et des quiz par niveau.

## Atelier de lecture

Ouvrez **Atelier de lecture** ou ajoutez `#atelier` à l’adresse de l’application. Les quatre lectures sont indépendantes et accessibles dès le départ. Sélectionnez une zone sur la photographie ou son bouton sous la question. Un agrandissement permet d’examiner l’inscription. Chaque lecture comporte cinq étapes avec indices et corrigés, jusqu’à la reconstitution du nom ou de la traduction.

| Niveau | Objet et notice du Metropolitan Museum of Art | Travail proposé |
| --- | --- | --- |
| Débutant | [Éclat de calcaire, 23.3.4](https://www.metmuseum.org/art/collection/search/545148) | Reconnaître la croix ânkh, le pilier djed et le sceptre ouas. |
| Intermédiaire | [Scarabée de Thoutmosis III, 09.180.942](https://www.metmuseum.org/art/collection/search/557076) | Lire le nom de couronnement malgré l’antéposition honorifique. |
| Avancé | [Scarabée d’Hatchepsout, 27.3.271](https://www.metmuseum.org/art/collection/search/559844) | Distinguer les titres, le cartouche de Maâtkarê et le souhait final. |
| Approfondi | [Stèle de Mérenptah, 04.2.533](https://www.metmuseum.org/art/collection/search/556552) | Analyser le début de la première ligne de la formule d’offrande à Osiris. |

Les signes sont normalisés pour la lecture. Le dernier atelier porte sur un extrait de la stèle. Le bilan conserve le meilleur score et permet de retrouver chaque groupe sur la photographie. Chaque réponse juste du meilleur essai terminé vaut 5 XP.

## Données

Le navigateur conserve la progression sous la clé `sesh:course:v1` de `localStorage`, à l’échelle de l’origine. Aucun résultat n’est envoyé à un serveur. Dans **Paramètres**, exportez une sauvegarde JSON avant de changer de navigateur ou d’hébergement, puis importez-la sur l’autre appareil. L’import remplace les données locales après confirmation.

Les cartes à revoir reviennent le jour même. Un rappel réussi programme les rencontres suivantes à 1, 3, 7, 14 puis 30 jours. Les échéances et la série sont calculées en jours calendaires locaux.

Les sauvegardes de la version 1.0 restent importables. Le champ facultatif `readings` associe à chaque identifiant de lecture les réponses validées, l’état de la correction et le meilleur score. Une réponse en cours d’assemblage est enregistrée après validation.

## Développement

```sh
npm test
```

Les tests utilisent le module `node:test` et couvrent les 96 exercices du parcours, les 20 étapes de l’atelier, les repères sur les photos, les renvois aux fiches, la génération des quiz, les accents, les scores, les révisions et les sauvegardes.

| Fichier | Contenu |
| --- | --- |
| `dist/course.js` | Leçons, exemples, questions et corrigés |
| `dist/readings.js` | Notices, extraits, exercices et coordonnées des repères en pourcentage |
| `dist/atelier.js`, `dist/atelier.css` | Galerie, zoom, exercices sur photos et bilans de lecture |
| `dist/signs.js` | Répertoire des signes, de leurs valeurs de travail et de leurs codes |
| `dist/engine.js` | Moteur des exercices, révisions et validation des sauvegardes |
| `dist/app.js` | Navigation, rendu HTML et interactions |
| `dist/style.css`, `dist/icons.js` | Interface et icônes |
| `dist/assets/` | Illustrations, photographies et polices locales avec leurs licences |
| `server.js` | Serveur de développement |
| `tests/sesh.test.js`, `tests/atelier.test.js` | Tests automatisés |

Dans les exemples, une barre oblique empile les signes, une barre verticale sépare des lignes, un tilde initial inverse la ligne et un arobase initial entoure un nom d’un cartouche. Les identifiants des leçons correspondent à leur position dans le cours. Si vous modifiez cet ordre, prévoyez la migration des sauvegardes.

## Choix pédagogiques et références

Les graphies sont normalisées, souvent linéarisées, et des espaces facilitent l’analyse des groupes. Le dernier texte est une reconstitution pédagogique. Les illustrations d’ambiance créées pour Sesh sont distinctes des caractères Unicode utilisés dans les exercices. Les fiches donnent une valeur usuelle par signe et ne recensent pas toutes les lectures possibles.

- [University College London, Digital Egypt for Universities](https://www.ucl.ac.uk/museums-static/digitalegypt/writing/system.html) pour les fonctions des signes et [l’orientation](https://www.ucl.ac.uk/museums-static/digitalegypt/art/oriention.html).
- [Stéphane Polis, Université de Liège, Les unilitères](https://lms.fun-mooc.fr/asset-v1%3Aulg%2B108024%2Bsession01%2Btype%40asset%2Bblock/6.2_Unilite_res.pdf).
- [Répertoire des signes de Gardiner](https://www.egyptianhieroglyphs.net/gardiners-sign-list/) et [grammaire introductive](https://www.egyptianhieroglyphs.net/egyptian-hieroglyphs/lesson-1/).
- [Metropolitan Museum of Art, scarabée de Thoutmosis III](https://www.metmuseum.org/art/collection/search/557076), [stèle de Mérenptah](https://www.metmuseum.org/art/collection/search/556552) et [stèle au nom illisible](https://www.metmuseum.org/art/collection/search/556778).
- Pour approfondir, Pierre Grandet et Bernard Mathieu, *Cours d’égyptien hiéroglyphique*, et James P. Allen, *Middle Egyptian*.

Les polices DM Sans, Lora, Noto Sans et Noto Sans Egyptian Hieroglyphs sont livrées en WOFF. Les textes de licence SIL Open Font License 1.1 accompagnent ces fichiers dans `dist/assets/fonts/`.

Les quatre photographies de `dist/assets/met/` proviennent des notices du tableau ci-dessus, identifiées comme relevant du domaine public par le [programme Open Access du Met](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access). The Metropolitan Museum of Art, New York, Rogers Fund, 1923, 1909 et 1927, et don de Darius Ogden Mills, 1904. Le navigateur superpose les repères aux images locales.
