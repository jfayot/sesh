// Les cadres [x, y, largeur, hauteur] sont en pourcentage de la photo entière.
// Pour une question de repérage, chaque réponse a son cadre. Pour un assemblage,
// les segments sont dans l’ordre attendu et sont mélangés par l’interface.
function locate(prompt, glyph, hint, options, targets, correct, explanation) {
  return {type:'locate',prompt,glyph,hint,options,targets,correct,boxes:[targets[correct]],explanation};
}
function question(prompt, glyph, boxes, hint, answer, b, c, explanation) {
  return {type:'choice',prompt,glyph,boxes,hint,options:[answer,b,c],correct:0,explanation};
}
function assemble(prompt, glyph, boxes, hint, options, explanation) {
  return {type:'order',prompt,glyph,boxes,hint,options,explanation};
}

const ankh=[22,26,19,40], djed=[40,26,20,40], was=[60,26,14,40];
const men=[27,53,44,18], maat=[36,47,18,33];
const opening=[60,62.5,13,5.4], osiris=[48,62.5,12,5.4];

export const readings=[
  {
    id:'ostracon', level:0, lesson:5, title:'Le dessin du scribe',
    lead:'Retrouve trois signes sur une esquisse quadrillée et lis le souhait qu’ils forment.',
    object:'Éclat de calcaire dessiné à l’encre', inventory:'23.3.4', met:545148,
    image:'545148.jpg', width:843, date:'Vers 1473–1458 av. J.-C.',
    alt:'Sur un éclat de pierre, une grille rouge encadre trois grands signes. Le dessin de gauche est en partie effacé.',
    reading:'ꜥnḫ ḏd wꜣs', translation:'Vie, stabilité et puissance.',
    note:'Un éclat de pierre utilisé pour écrire ou dessiner s’appelle un ostracon. Le quadrillage aidait l’artiste à reporter les signes à une autre échelle.',
    steps:[
      locate('Où est la croix ânkh sur la pierre ?', '𓋹',
        'Cherche une boucle au-dessus d’une barre horizontale. Le trait d’encre est assez pâle.',
        ['À gauche','Au centre','À droite'],[ankh,djed,was],0,
        'À gauche, la boucle et la traverse sont encore visibles. Cette croix se lit ꜥnḫ et signifie « vie ».'),
      question('Quel mot évoque le pilier central ?', '𓊽',[djed],
        'Ses étages reposent sur une large base. Imagine ce qui empêche une construction de vaciller.',
        'La stabilité','La vie','La lumière',
        'Le pilier djed, ḏd, signifie ici « stabilité ». Ses barres supérieures sont plus épaisses que le quadrillage qui les traverse.'),
      question('Comment translittérer le sceptre de droite ?', '𓌀',[was],
        'Le nom usuel de ce sceptre est « ouas ». Sa lecture commence par w.',
        'wꜣs','ꜥnḫ','ḏd',
        'Le sceptre ouas, wꜣs, représente la puissance. Regarde sa tête inclinée et son pied fourchu.'),
      question('Quels traits faut-il écarter de la lecture ?', '𓋹 𓊽 𓌀',[[19,26,56,40]],
        'Suis les traits qui traversent plusieurs signes à intervalles réguliers.',
        'Les lignes du quadrillage','Les étages du pilier','La boucle de la croix',
        'La grille rouge sert de guide au dessinateur. Elle traverse la composition sans ajouter de mot.'),
      assemble('Traduis les trois signes de gauche à droite.', '𓋹 𓊽 𓌀',[[19,26,56,40]],
        'Commence par la croix et termine par le sceptre.',
        ['Vie','stabilité','puissance'],
        'La croix donne la vie, le pilier la stabilité et le sceptre la puissance. Ce groupe forme un souhait.')
    ]
  },
  {
    id:'thoutmosis', level:1, lesson:12, title:'Le nom de Thoutmosis III',
    lead:'Isole un cartouche entre deux motifs, puis retrouve l’ordre de lecture du nom royal.',
    object:'Scarabée de Thoutmosis III', inventory:'09.180.942', met:557076,
    image:'557076.jpg', width:1000, date:'Vers 1479–1300 av. J.-C.',
    alt:'Revers ovale en stéatite bleutée. Deux cobras entourent un vase au-dessus de trois signes cerclés. En bas se trouve un collier.',
    reading:'mn-ḫpr-Rꜥ', translation:'Menkhéperrê, nom de couronnement de Thoutmosis III.',
    note:'Ce nom a continué à apparaître sur des sceaux après la mort du roi. Il aide à reconnaître le souverain évoqué, mais ne suffit pas à dater la fabrication du scarabée.',
    steps:[
      locate('Quel cadre contient le cartouche royal ?', '@𓇳𓏠𓆣',
        'Cherche une boucle allongée fermée par une barre à son extrémité.',
        ['Le motif supérieur','La bande ovale','Le motif inférieur'],[[28,18,41,35],men,[32,71,35,11]],1,
        'La bande ovale isole le nom royal. Au-dessus, deux cobras encadrent un vase. Le motif du bas est le signe de l’or.'),
      question('Quelle valeur donne le plateau à pions ?', '𓏠',[[36,56,18.5,10]],
        'C’est un bilitère. Sa seconde consonne est aussi celle de l’ondulation de l’eau.',
        'mn','nb','pr',
        'Le plateau de jeu Y5 note mn. Ici, les petites saillies au-dessus du rectangle permettent de reconnaître les pions.'),
      question('Quel groupe de consonnes note l’insecte ?', '𓆣',[[55,55,11.5,13]],
        'Le verbe « devenir » fournit la lecture de ce trilitère.',
        'ḫpr','nfr','ḥtp',
        'Le scarabée L1 note ḫpr. Distingue la forme de l’objet entier de celle de l’insecte gravé à l’intérieur du nom.'),
      question('Pourquoi le disque solaire peut-il être écrit en tête ?', '𓇳',[[28,57,8,9]],
        'Le disque désigne Rê. Le nom d’un dieu peut recevoir une place privilégiée.',
        'Par respect pour Rê','Pour indiquer le premier jour du règne','Pour signaler la fin de la phrase',
        'Par antéposition honorifique, le nom de Rê occupe une place d’honneur dans la graphie. Ici, on le prononce à la fin du nom.'),
      assemble('Rétablis le nom dans son ordre de lecture.', '@𓇳𓏠𓆣',[men],
        'Lis d’abord le plateau, puis l’insecte. Termine par le nom du dieu solaire.',
        ['mn','ḫpr','Rꜥ'],
        'La lecture mn-ḫpr-Rꜥ donne le nom conventionnel Menkhéperrê. Le collier d’or, nbw, se trouve à l’extérieur du cartouche et ne fait pas partie du nom.')
    ]
  },
  {
    id:'hatchepsout', level:2, lesson:13, title:'Les titres d’Hatchepsout',
    lead:'Distingue les titres du nom royal et reconstitue le souhait qui les accompagne.',
    object:'Scarabée au nom de Maâtkarê', inventory:'27.3.271', met:559844,
    image:'559844.png', width:893, date:'Vers 1473–1458 av. J.-C.',
    alt:'Sous deux cobras dressés dos à dos, un cartouche vertical est entouré de petits groupes à gauche et à droite.',
    reading:'nṯr nfr · nb tꜣwy · Mꜣꜥt-kꜣ-Rꜥ · dj ꜥnḫ ḏt',
    translation:'Le dieu parfait, maître des Deux Terres, Maâtkarê, doué de vie pour toujours.',
    note:'Maâtkarê est le nom de couronnement d’Hatchepsout. La traduction conserve le masculin des titres royaux de cette inscription. Le nom peut se comprendre comme « Maât est le ka de Rê ».',
    steps:[
      locate('Où sont l’étendard et le signe nfr ?', '𓊹𓄤',
        'Cherche deux hampes côte à côte, l’une avec un fanion et l’autre avec une base en forme de cœur.',
        ['À gauche du cartouche','Dans le cartouche','À droite du cartouche'],
        [[24,44,15,16],maat,[53.5,43,17,19]],2,
        'À droite, l’étendard nṯr est suivi de nfr. L’adjectif qualifie le nom qui précède. Le musée traduit ce titre par « le dieu parfait ».'),
      question('Comment lire le groupe à la corbeille ?', '𓎟 𓇾𓇾',[[24,44,15,16]],
        'Sous la corbeille nb, les deux marques horizontales signalent le duel de tꜣ.',
        'Le maître des Deux Terres','Les deux maîtres de la terre','Toutes les terres',
        'Dans ce titre, nb signifie « maître ». La dualité porte sur tꜣwy, les Deux Terres, soit la Haute et la Basse-Égypte.'),
      question('Quel nom se cache dans le cartouche ?', '@𓇳𓁦𓂓',[maat],
        'La figure assise coiffée d’une plume est Maât. Les bras levés donnent kꜣ et le disque de Rê se lit en dernier.',
        'Mꜣꜥt-kꜣ-Rꜥ','Mn-ḫpr-Rꜥ','Nb-ḫprw-Rꜥ',
        'La figure de Maât et les bras du ka permettent de lire Maâtkarê. Les signes sont imbriqués dans le petit ovale. La version en ligne les sépare pour faciliter la lecture.'),
      question('Quel souhait expriment les signes du bas ?', '𓏙 𓋹 𓆓𓏏',[[55,59,5.6,8.5],[25,59.7,11,15.5],[54,63,15,12]],
        'Repère la croix à gauche. À droite, sous le pain conique, le cobra ḏ et le petit pain t forment ḏt, « éternellement ».',
        'Doué de vie pour toujours','Maître de toutes les terres','Fils du dieu solaire',
        'Le pain conique écrit dj, « donné ». Avec ꜥnḫ, « vie », et ḏt, « pour toujours », la formule souhaite la vie éternelle au souverain.'),
      assemble('Recompose la traduction de la titulature.', '𓊹𓄤 𓎟𓇾𓇾|𓇳𓁦𓂓 𓏙𓋹𓆓𓏏',[[23,43,48,37]],
        'Lis les deux titres en commençant par nṯr nfr, puis le nom de couronnement. Le souhait vient en dernier.',
        ['Le dieu parfait','maître des Deux Terres','Maâtkarê','doué de vie pour toujours'],
        'L’inscription se construit autour du nom de couronnement. Les deux titres précèdent le nom, puis vient le souhait dj ꜥnḫ ḏt.')
    ]
  },
  {
    id:'merenptah', level:3, lesson:20, title:'La stèle de Mérenptah',
    lead:'Passe du décor au texte et déchiffre le début d’une formule d’offrande à Osiris.',
    object:'Stèle de Mérenptah en calcaire peint', inventory:'04.2.533', met:556552,
    image:'556552.jpg', width:667, date:'Vers 1802–1550 av. J.-C.',
    alt:'Deux yeux encadrent un disque au sommet. Mérenptah est assis à gauche, face à une femme debout. Sous la scène, trois lignes de texte sont gravées.',
    reading:'ḥtp dj nsw Wsjr […]', translation:'Une offrande que donne le roi à Osiris…',
    note:'Ce passage est le début de la première des trois lignes, sous la scène. Les crochets indiquent ici la suite laissée de côté. La stèle est dédiée à un homme nommé Mérenptah. Osiris est le dieu invoqué.',
    steps:[
      locate('Où se trouve la paire d’yeux oudjat ?', '𓂀',
        'Cherche deux yeux symétriques munis d’une longue marque recourbée.',
        ['Dans le cintre','Sur la table','Sous la scène'],
        [[28,18,44,11],[47,44,17,8],[25,62.5,48,17]],0,
        'Les deux yeux du cintre ont une fonction protectrice. Pour lire la formule d’offrande, déplace maintenant le regard vers les trois lignes du bas.'),
      question('Dans quel sens lire la première ligne sous la scène ?', '𓇓𓏏 𓊵 𓏙',[[25,62.5,48,5.5]],
        'Agrandis la ligne et regarde l’oiseau à son extrémité gauche. On commence du côté vers lequel les êtres animés regardent.',
        'De droite à gauche','De gauche à droite','En colonnes verticales',
        'L’oiseau regarde vers la droite. Pars donc du bord droit, où apparaît le jonc royal. Les caractères de l’exercice sont remis dans le sens de lecture moderne.'),
      question('Quelle lecture conventionnelle donner à l’ouverture ?', '𓇓𓏏 𓊵 𓏙',[opening],
        'Le mot « roi » a une place d’honneur dans la graphie. Pour dire la formule, commence par le pain sur la natte.',
        'ḥtp dj nsw','nsw ḥtp dj','dj nsw ḥtp',
        'On lit traditionnellement ḥtp dj nsw, « une offrande que donne le roi ». Le jonc de nsw se voit en premier sur la pierre.'),
      question('Quel nom divin suit cette ouverture ?', '𓊨𓁹𓀭',[osiris],
        'Repère l’œil à gauche de l’ouverture, puis la figure divine assise. Le déterminatif ne se prononce pas.',
        'Wsjr, Osiris','Rꜥ, Rê','Ḥr, Horus',
        'L’œil appartient ici à la graphie du nom d’Osiris. Le dieu assis le classe comme divinité. Compare ce groupe avec les deux grands yeux protecteurs du cintre.'),
      assemble('Traduis le début de la première ligne.', '𓇓𓏏 𓊵 𓏙 𓊨𓁹𓀭',[[48,62.5,25,5.5]],
        'Commence par le don, ajoute le verbe puis son sujet. La divinité invoquée vient en dernier.',
        ['Une offrande','que donne','le roi','à Osiris'],
        'Le roi donne l’offrande et Osiris est invoqué. Le nom du propriétaire de la stèle n’apparaît pas dans cet extrait.')
    ]
  }
];
