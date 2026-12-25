// Les graphies sont linéarisées, sauf les groupes explicitement empilés avec « / ».
// Un ~ indique une ligne retournée, un @ un cartouche.
export const levels = [
  {name:'Débutant', title:'Les fondamentaux', desc:'Découvre les bases de l’écriture égyptienne et apprends à lire tes premiers hiéroglyphes.'},
  {name:'Intermédiaire', title:'Des signes aux mots', desc:'Repère les groupes de consonnes et découvre comment les scribes précisaient le sens des mots.'},
  {name:'Avancé', title:'La langue des scribes', desc:'Explore la grammaire du moyen égyptien et apprends à traduire des phrases courtes.'},
  {name:'Approfondi', title:'Lire les inscriptions', desc:'Déchiffre un nom royal et reconstitue la formule d’offrande d’une stèle, groupe par groupe.'}
];
export const lessons = [];
function lesson(title, minutes, art, intro, sample, caption, method, example, questions) {
  const id = lessons.length;
  lessons.push({id, level: Math.floor(id/6), number:id%6+1, title, minutes, art, intro, sample, caption, method, example, questions});
}
function q(prompt, sample, answer, b, c, explanation) {
  return { type:'choice', prompt, sample, answer, options:[answer,b,c], explanation };
}
function order(prompt, sample, parts, explanation) {
  return { type:'order', prompt, sample, parts, answer:parts.join(' '), explanation };
}

// Niveau 1
lesson('Le sens de lecture', 4, 0,
  'Repère un animal ou un personnage de profil. Dans une inscription ordinaire, son regard pointe vers le début de la ligne.',
  '𓅭𓇳', 'Le canard regarde vers la gauche. Commence à gauche, face à lui.',
  'Ici, lis d’abord le canard puis le soleil. Ce groupe se lit sꜣ Rꜥ, « fils de Rê ». Retourne la ligne pour voir la même expression écrite dans l’autre sens.',
  'Dans une colonne, commence par le haut. S’il y a plusieurs colonnes, l’orientation des figures indique par quelle colonne commencer. Un disque seul ne donne pas cet indice.',
  [
    q('De quel côté commence cette ligne ?', '𓅭𓇳', 'À gauche','À droite','Au centre','Le bec pointe à gauche. On part donc de la gauche pour aller vers la droite.'),
    q('Dans quel sens faut-il lire cette version ?', '~𓅭𓇳','De droite à gauche','De gauche à droite','De bas en haut','La ligne est retournée. Le canard regarde vers la droite, où commence cette inscription.'),
    q('Dans une colonne ordinaire, quel signe lit-on en premier ?', '𓅭/𓇳','Celui du haut','Celui du bas','Le plus petit','La lecture descend dans une colonne, quel que soit le sens de succession des colonnes.'),
    order('Place les signes dans leur ordre de lecture.', '~𓅭𓇳',['𓅭','𓇳'],'Même si l’inscription est inversée, le canard reste le premier signe du titre « fils de Rê ».')
  ]);
lesson('Les signes unilitères', 6, 1,
  'Un unilitère note une consonne. Pour le lire, détache-toi de ce que l’image représente. La bouche peut donner r et l’ondulation de l’eau, n.',
  '𓂋/𓈖','r + n donne rn, « nom ».',
  'Les scribes organisent les signes en blocs, les cadrats. Si deux signes sont superposés, commence par celui du haut. La même suite peut aussi être écrite sur une ligne.',
  'Ajoute deux oiseaux à ton répertoire. La chouette vaut m et le poussin de caille vaut w. Ensemble, m et w permettent de noter mw, « eau ». Retrouve les autres unilitères dans le dictionnaire.',
  [
    q('Quelle consonne note la bouche ?', '𓂋','r','w','m','La bouche D21 note ici r, comme au début de rn.'),
    q('Quelle est la valeur de cette ligne ondulée ?', '𓈖','n','r','m','Une ondulation N35 note n. Trois ondulations superposées peuvent désigner l’eau.'),
    q('Quel oiseau écrit m ?', '', '𓅓','𓅱','𓅭','La chouette écrit m. Le poussin note w et le canard peut noter sꜣ.'),
    order('Écris mw, « eau », avec les deux oiseaux.', '', ['𓅓','𓅱'],'On écrit d’abord m avec la chouette, puis w avec le poussin de caille.')
  ]);
lesson('Le rôle des signes', 5, 2,
  'Un signe peut écrire un son, représenter un mot ou renseigner sur le sens d’un autre groupe. C’est son emploi dans le texte qui permet de choisir.',
  '𓊪𓏏𓇯','p + t + ciel donne pt, « ciel ».',
  'Le tabouret et le petit pain sont des phonogrammes. Ils fournissent p et t. La voûte céleste qui termine le mot est ici un déterminatif. Elle confirme le sens sans ajouter de consonne.',
  'Un logogramme écrit un mot entier. Par exemple, le plan de maison suivi du trait vertical peut écrire pr, « maison ». Le même dessin peut avoir un autre rôle ailleurs.',
  [
    q('Dans cette écriture de pt, à quoi sert la voûte ?', '𓊪𓏏𓇯','Elle précise le sens','Elle ajoute un deuxième t','Elle indique un pluriel','Le ciel est ici un déterminatif. Les consonnes sont déjà écrites.'),
    q('Quel signe fournit le p de pt ?', '𓊪𓏏𓇯','𓊪','𓏏','𓇯','Le tabouret Q3 note p, le pain X1 note t.'),
    q('Comment appelle-t-on un signe qui écrit un mot entier ?', '𓉐𓏤','Un logogramme','Un unilitère','Un déterminatif','Le plan de maison sert ici à écrire directement le mot pr.'),
    order('Compose pt à partir de p, de t et du déterminatif du ciel.', '', ['𓊪','𓏏','𓇯'],'Le déterminatif suit la partie sonore du mot.')
  ]);
lesson('La translittération', 6, 3,
  'Translittérer, c’est noter les signes au moyen de caractères conventionnels. Traduire, c’est exprimer ce que le mot signifie en français.',
  '𓋴𓈖𓀀','sn est la translittération. « Frère » est la traduction.',
  'L’étoffe pliée écrit s et l’onde écrit n. L’homme assis précise le sens. Les voyelles n’étaient généralement pas écrites. La lecture scolaire « sen » est une convention moderne.',
  'Conserve les signes distinctifs. Le cobra vaut ḏ, la main vaut d. Ensemble ils écrivent ḏd, « dire ». Le roseau j est aussi transcrit ỉ dans d’autres ouvrages.',
  [
    q('Quelle est la translittération de « frère » ?', '𓋴𓈖𓀀','sn','sen','frère','On relève s puis n. L’homme assis reste muet dans cette graphie.'),
    q('Qu’exprime « frère » dans la fiche de sn ?', '', 'La traduction','La prononciation antique','Le numéro du signe','La traduction donne le sens en français.'),
    q('Lequel de ces signes note ḏ ?', '', '𓆓','𓂧','𓈖','Le cobra vaut ḏ. La main note d sans trait.'),
    order('Compose le verbe ḏd, « dire ».','',['𓆓','𓂧'],'Le cobra ḏ précède la main d. Le trait sous la première lettre distingue les deux consonnes.')
  ]);
lesson('Les premiers mots', 5, 4,
  'Certains mots fréquents tiennent dans un seul dessin. Trois signes reviennent souvent sur les monuments et les objets.',
  '𓋹 𓊽 𓌀','ꜥnḫ, ḏd, wꜣs — vie, stabilité, puissance.',
  'La croix bouclée se lit ꜥnḫ, « vie ». Le pilier à étages se lit ḏd, « stabilité ». Le long sceptre à pied fourchu note wꜣs, « puissance ». Ici les espaces séparent les mots pour faciliter la lecture.',
  'Compare le pilier ḏd avec le cobra et la main de la leçon précédente. Deux mots peuvent partager une translittération tout en ayant des sens différents.',
  [
    q('Quel signe représente la vie ?', '','𓋹','𓊽','𓌀','L’ânkh a une boucle au-dessus de sa barre transversale.'),
    q('Que signifie ce pilier dans la série étudiée ?', '𓊽','Stabilité','Parole','Puissance','Le pilier djed évoque la stabilité. Le verbe « dire » se note aussi ḏd, avec d’autres signes.'),
    q('Quelle lecture correspond au sceptre ouas ?', '𓌀','wꜣs','ḏd','ꜥnḫ','Ce long sceptre note wꜣs, la puissance.'),
    order('Écris « vie, stabilité, puissance » dans cet ordre.','',['𓋹','𓊽','𓌀'],'Croix bouclée, pilier puis sceptre. Cette association est fréquente dans les décors royaux.')
  ]);
lesson('Compter en hiéroglyphes', 5, 5,
  'Les nombres entiers s’écrivent par addition. Chaque signe garde sa valeur, même quand sa place change.',
  '𓍢 𓎆𓎆 𓏺𓏺𓏺','100 + 20 + 3 donne 123.',
  'Un trait vaut 1, une entrave en forme d’arche vaut 10, une corde enroulée vaut 100 et le lotus vaut 1 000. Compte d’abord les exemplaires de chaque signe.',
  'Pour 102, on écrit une corde et deux traits. Il n’y a pas besoin d’un zéro à la place des dizaines. Hors contexte numérique, des traits peuvent aussi indiquer un pluriel.',
  [
    q('Quelle quantité est écrite ici ?', '𓎆𓎆𓏺𓏺','22','202','4','Deux dizaines et deux unités donnent 22.'),
    q('Quel signe note une centaine ?', '','𓍢','𓆼','𓎆','La corde enroulée vaut 100. Le lotus vaut 1 000.'),
    q('Quelle valeur lis-tu ?', '𓆼𓍢𓍢𓏺','1 201','1 021','12 001','Un millier, deux centaines et une unité donnent 1 201.'),
    order('Range ces valeurs de la plus grande à la plus petite.','',['𓆼','𓍢','𓎆','𓏺'],'Lotus, corde, entrave, trait. Ensemble, ils valent 1 111.')
  ]);

// Niveau 2
lesson('Les bilitères', 5, 2,
  'Un bilitère note deux consonnes d’un seul geste. Le nombre de dessins ne suffit donc pas pour connaître le nombre de consonnes.',
  '𓉐 𓎟 𓏠','Trois signes à comparer, pr, nb et mn.',
  'Le plan de maison note pr. La corbeille sans anse note nb. Le plateau de jeu surmonté de pions note mn. Ici, chaque signe est présenté isolément.',
  'Observe aussi le visage ḥr, les bras levés kꜣ et le canard sꜣ. Dans un titre, nb suivi de tꜣ peut se comprendre comme « maître du pays ».',
  [
    q('Quelle valeur donne la corbeille sans anse ?', '𓎟','nb','k','mn','V30 écrit nb. Le panier avec anse V31 note k.'),
    q('Combien de consonnes note ce plan ?', '𓉐','Deux','Une','Trois','pr est un groupe de deux consonnes.'),
    q('Retrouve le signe mn.', '', '𓏠','𓁷','𓂓','Le plateau de jeu note mn, le visage ḥr et les bras kꜣ.'),
    order('Associe les lectures aux trois signes, de gauche à droite.', '𓏠 𓉐 𓎟',['mn','pr','nb'],'On reconnaît le plateau, la maison puis la corbeille.')
  ]);
lesson('Les trilitères', 6, 5,
  'Un trilitère écrit trois consonnes. Cherche d’abord ces groupes avant de décomposer un mot en signes plus simples.',
  '𓄤 𓆣 𓊵','nfr, « beau » · ḫpr, « devenir » · ḥtp, « offrande ».',
  'Le cœur et la trachée donnent nfr. Le scarabée note ḫpr. La natte portant un pain note ḥtp, qui peut aussi exprimer le fait d’être satisfait.',
  'L’étendard nṯr, « dieu », et la croix ꜥnḫ, « vie », sont d’autres groupes de trois consonnes. Un même signe peut servir à la fois pour ses sons et pour le mot qu’il représente.',
  [
    q('Quel groupe lit-on sur le scarabée ?', '𓆣','ḫpr','nfr','ḥtp','Le scarabée note les trois consonnes ḫ, p et r.'),
    q('Quel signe peut écrire « beau » ?', '','𓄤','𓊵','𓊹','Le cœur et la trachée se lisent nfr.'),
    q('Quel est le trilitère parmi ces signes ?', '','𓊹','𓏠','𓋴','L’étendard note nṯr, le plateau mn et l’étoffe s.'),
    order('Décompose la lecture du pain sur la natte.', '𓊵',['ḥ','t','p'],'La lecture ḥtp est à retenir pour les formules d’offrande.')
  ]);
lesson('Les compléments phonétiques', 6, 1,
  'Certains unilitères rappellent une consonne déjà écrite par un autre signe. Ils guident la lecture sans doubler cette consonne.',
  '𓄤𓆑𓂋','nfr + f + r se lit nfr.',
  'Le cœur et la trachée donnent déjà nfr. La vipère et la bouche confirment les deux dernières consonnes. On ne lit donc qu’une seule fois f et r.',
  'Le plateau mn suivi de l’onde n se lit mn. Dans 𓄔𓅓, l’oreille sḏm est suivie de la chouette m. Le tout se lit sḏm, « entendre ». Vérifie toujours le mot avant de supprimer une répétition.',
  [
    q('Comment lis-tu ce groupe ?', '𓏠𓈖','mn','mnn','nm','L’onde confirme le n du bilitère.'),
    q('Que précise la vipère dans cet exemple ?', '𓄤𓆑𓂋','Le f de nfr','Un pronom possessif','La fin d’une phrase','Elle complète le trilitère. Elle ne sert pas de pronom ici.'),
    q('Quelle lecture retiens-tu ?', '𓄔𓅓','sḏm','sḏmm','m','La chouette complète le m déjà porté par l’oreille.'),
    order('Écris nfr avec deux compléments, f puis r.', '',['𓄤','𓆑','𓂋'],'Le signe principal est suivi de deux rappels sonores.')
  ]);
lesson('Les déterminatifs', 5, 3,
  'Les textes séparent rarement les mots par des espaces. Un déterminatif, aussi appelé classificateur, aide à trouver une fin de mot et à comprendre sa catégorie.',
  '𓆎𓅓𓏏𓊖','Kmt, « Égypte ». Le dernier signe classe un lieu.',
  'Le premier signe donne km, la chouette en rappelle le m et le pain ajoute t. La localité O49, dessinée comme un carrefour dans un cercle, ne se prononce pas dans ce nom.',
  'Les jambes en marche orientent vers un mouvement. Un homme assis peut désigner une personne et la figure divine une divinité. Ce sont des indices, pas des traductions complètes.',
  [
    q('Quel signe classe ici le nom du pays ?', '𓆎𓅓𓏏𓊖','𓊖','𓆎','𓏏','Le dernier signe, O49, est un indice géographique.'),
    q('Que suggèrent ces jambes à la fin d’un mot ?', '𓂻','Un déplacement','Une habitation','Une boisson','Elles classent notamment des verbes de mouvement.'),
    q('Dans Kmt, quel est le rôle de la chouette ?', '𓆎𓅓𓏏𓊖','Confirmer le m','Marquer le pays','Ajouter un second m','Elle rappelle le dernier son de km. C’est le cercle qui classe le lieu.'),
    order('Reconstitue Kmt avec son complément et son déterminatif.','',['𓆎','𓅓','𓏏','𓊖'],'km, rappel de m, terminaison t et signe de localité.')
  ]);
lesson('Le genre et le nombre', 7, 0,
  'En moyen égyptien, la fin du nom aide à repérer son genre et son nombre. Le féminin singulier se termine souvent par t.',
  '𓋴𓈖𓀀 𓋴𓈖𓏏𓁐','sn, « frère » · snt, « sœur ».',
  'Compare les deux mots. Le petit pain ajoute t et la figure assise change. Pour de nombreux noms, le masculin pluriel se termine par w et le féminin pluriel par wt.',
  'Les trois traits peuvent signaler un pluriel, même si le w n’est pas écrit. Le duel sert notamment à parler de paires. Deux signes de terre peuvent écrire tꜣwy, « les Deux Terres ».',
  [
    q('Quelle consonne marque ici le féminin ?', '𓋴𓈖𓏏𓁐','t','s','n','Le pain t suit la base sn. La femme assise sert de déterminatif.'),
    q('Quel nombre évoquent ces trois traits après un nom ?', '𓏥','Le pluriel','Le duel','Le singulier','Les trois traits sont une marque du pluriel en contexte nominal.'),
    q('À quoi renvoie tꜣwy ?', '𓇾𓇾','Aux Deux Terres','Aux trois pays','À un seul village','Ce duel associe la Haute et la Basse-Égypte.'),
    order('Écris snt, « sœur », puis ajoute la figure appropriée.', '',['𓋴','𓈖','𓏏','𓁐'],'s, n, t puis le déterminatif de personne féminine.')
  ]);
lesson('Les noms royaux', 6, 6,
  'Le cartouche est un contour ovale fermé par une barre. Il sert notamment à isoler deux noms du roi, son nom de naissance et son nom de couronnement.',
  '𓅭𓇳','sꜣ Rꜥ, « fils de Rê », introduit souvent le nom de naissance.',
  'Distingue le titre et le nom qui suit. Le canard sꜣ et le disque Rꜥ forment un titre. Le jonc et l’abeille du titre de roi de Haute et Basse-Égypte précèdent souvent le nom de couronnement.',
  'Par respect, le nom d’un dieu peut être écrit en tête alors qu’il se lit plus loin. Cette antéposition honorifique est importante pour déchiffrer les cartouches.',
  [
    q('Que peut délimiter un cartouche ?', '', 'Un nom royal','Une date uniquement','Un mot au pluriel','Le cartouche entoure notamment les noms de naissance et de couronnement du souverain.'),
    q('Quel titre se lit ici ?', '𓅭𓇳','Fils de Rê','Maître de la maison','Roi des Deux Terres','Le canard écrit « fils » et le soleil désigne Rê.'),
    q('Pourquoi un dieu peut-il être écrit avant sa place dans la lecture ?', '', 'Par déférence','Pour noter le duel','Pour remplacer un déterminatif','L’antéposition honorifique met graphiquement le dieu en avant.'),
    order('Place le titre avant le nom de naissance dans la traduction.', '',['Fils','de Rê','Toutânkhamon'],'On distingue le titre « fils de Rê » du nom contenu dans le cartouche.')
  ]);

// Niveau 3
lesson('L’accord de l’adjectif', 6, 3,
  'Dans un groupe nominal, l’adjectif épithète suit généralement le nom. Il s’accorde avec lui en genre et en nombre.',
  '𓊹𓏏 𓄤𓏏','nṯrt nfrt, « une belle déesse ».',
  'L’étendard note nṯr. Le t en fait ici un féminin, nṯrt. L’adjectif nfr prend lui aussi le t du féminin. Le français place souvent « belle » avant le nom.',
  'Compare nṯr nfr, « un dieu parfait », et nṯrw nfrw, « de beaux dieux ». Avec l’adjectif en tête, nfr nṯr peut en revanche former une phrase, « le dieu est beau ».',
  [
    q('Quelle forme complète nṯrt, « déesse » ?', '𓊹𓏏','nfrt','nfrw','nfr','L’adjectif épithète prend le féminin singulier du nom.'),
    q('Comment traduire ce groupe nominal ?', '𓊹𓏏 𓄤𓏏','Une belle déesse','Un dieu est beau','Des dieux parfaits','Les deux t signalent ici le féminin et le nom vient en premier.'),
    q('Quelle est la forme masculine plurielle attendue ?', '', 'nṯrw nfrw','nṯrt nfrt','nfr nṯr','Le w apparaît ici sur le nom et sur l’adjectif.'),
    order('Forme « une belle déesse » avec les deux groupes.', '',['𓊹𓏏','𓄤𓏏'],'L’épithète suit le nom dont elle reprend la terminaison.')
  ]);
lesson('Relier deux noms', 7, 7,
  'Le génitif exprime une relation comme celle de « la maison du roi ». Deux constructions reviennent en moyen égyptien.',
  '𓉐𓏤 𓎟𓏤','pr nb, « la maison du maître », dans cet exercice.',
  'Au génitif direct, place le nom de la chose possédée avant le possesseur. Ainsi, nb tꜣ signifie « maître du pays ». Le contexte est important. Avec nb employé comme adjectif, pr nb peut aussi signifier « toute maison ».',
  'Le génitif indirect utilise un mot de liaison accordé avec le premier nom. Compare pr n sš, « la maison du scribe », et snt nt sš, « la sœur du scribe ». Le t de nt reprend le féminin de snt.',
  [
    q('Comment lire nb tꜣ au génitif direct ?', '𓎟 𓇾','Maître du pays','Pays du maître','Chaque maître','Le second nom précise le premier.'),
    q('Quel mot de liaison choisir dans snt … sš ?', '', 'nt','n','m','L’accord dépend de snt, le premier nom, féminin singulier.'),
    q('Quel groupe présente un génitif indirect ?', '', 'pr n sš','nb tꜣ','nṯr nfr','Le mot de liaison n relie le masculin singulier pr à sš.'),
    order('Traduis « la maison du scribe » au génitif indirect.', '',['pr','n','sš'],'Le mot de liaison masculin singulier n suit pr.')
  ]);
lesson('Les pronoms suffixes', 6, 1,
  'Un pronom suffixe s’attache au mot précédent. En translittération, on indique ici cette liaison au moyen du signe égal.',
  '𓉐𓏤𓆑','pr=f, « sa maison » à lui.',
  'Après un nom, =f renvoie à un possesseur masculin, =s à un possesseur féminin et =k à un interlocuteur masculin. C’est la personne qui possède qui détermine le suffixe.',
  'Après une préposition, le suffixe en est le complément. Ainsi n=f veut dire « à lui ». Avec une forme verbale, le même suffixe peut désigner le sujet. La fonction change avec le support.',
  [
    q('Quelle lecture indique un possesseur masculin à la 3ᵉ personne ?', '𓉐𓏤𓆑','pr=f','pr=s','pr=k','La vipère note f. Le pronom suffixe indique ici « à lui ».'),
    q('Comment traduire n=s ?', '𓈖𓋴','À elle','Sa maison','À toi','Le suffixe féminin =s complète ici la préposition n.'),
    q('Quelle est la fonction du suffixe dans sn=k ?', '', 'Possesseur','Déterminatif','Adjectif','Après le nom « frère », =k indique « ton » en s’adressant à un homme.'),
    order('Écris rn=s, « son nom » à elle.', '',['𓂋','𓈖','𓋴'],'La bouche r et l’onde n écrivent rn. L’étoffe note =s.')
  ]);
lesson('Situer dans l’espace', 6, 8,
  'Pour situer une personne, l’égyptien peut juxtaposer un sujet et un groupe prépositionnel. En français, on ajoute souvent le verbe « être ».',
  '𓇋𓅱𓆑 𓅓 𓉐𓏤','jw=f m pr, « il est dans la maison ».',
  'Dans cette construction, jw introduit l’énoncé et porte le pronom sujet =f. La chouette note ici la préposition m, « dans ». Le plan de maison et son trait donnent pr.',
  'D’autres prépositions changent le rapport. ḥr peut signifier « sur », r marque souvent une direction et n peut signifier « pour ». Un même signe peut avoir plusieurs traductions selon le contexte.',
  [
    q('Quel élément indique le lieu dans jw=f m pr ?', '𓇋𓅱𓆑 𓅓 𓉐𓏤','m pr','jw','pr=f','Le groupe prépositionnel complet m pr exprime « dans la maison ».'),
    q('Quelle est la fonction de =f dans cette phrase ?', '', 'Sujet','Possesseur de pr','Préposition','Le suffixe est porté par jw. C’est le sujet « il ».'),
    q('Quelle préposition signifierait « sur » ?', '', 'ḥr','n','r','Le visage peut écrire ḥr, « sur ».'),
    order('Compose « elle est dans la maison ».', '',['jw=s','m','pr'],'Le suffixe féminin s se joint à jw, puis m introduit le lieu.')
  ]);
lesson('L’action accomplie', 8, 2,
  'Le verbe sḏm, « entendre », sert de modèle en grammaire. Dans l’énoncé étudié, la forme sḏm.n=f présente un événement accompli.',
  '𓇋𓅱 𓄔𓅓𓈖𓆑','jw sḏm.n=f, « il a entendu ».',
  'L’oreille sḏm et la chouette qui la complète donnent le verbe. Vient ensuite le n de la forme verbale, puis la vipère =f, le sujet. Le point et le signe égal aident à analyser ces éléments.',
  'Compare jw sḏm.n=s, « elle a entendu ». La valeur d’une forme dépend de sa construction et du contexte. Une simple onde n ne suffit jamais à reconnaître un passé.',
  [
    q('Quel signe écrit le sujet de sḏm.n=f ?', '𓄔𓅓𓈖𓆑','𓆑','𓈖','𓅓','La vipère finale écrit =f, « il ».'),
    q('Dans cette analyse, à quoi correspond le n ?', '', 'Un élément de la forme verbale','La préposition « pour »','Le nom du sujet','Le n s’intercale entre la base sḏm et le sujet suffixé.'),
    q('Quelle traduction convient à jw sḏm.n=s ?', '', 'Elle a entendu','Il a entendu','Sa maison','Le sujet =s est féminin et l’action est présentée comme accomplie.'),
    order('Reconstitue la forme « il a entendu » après jw.', '',['𓄔𓅓','𓈖','𓆑'],'L’ordre est base verbale avec son complément, marque n, puis sujet =f.')
  ]);
lesson('L’action en cours', 7, 0,
  'Pour présenter une action en train de se dérouler, une construction courante associe un sujet, la préposition ḥr et un infinitif.',
  '𓇋𓅱𓆑 𓁷𓂋 𓄔𓅓','jw=f ḥr sḏm, « il est en train d’écouter ».',
  'Le suffixe =f se place ici sur jw. Le visage ḥr, complété par la bouche r, introduit l’infinitif sḏm. On peut rendre le tout plus naturellement par « il écoute ».',
  'Compare jw sḏm.n=f, où le sujet suit le verbe. Pour distinguer les deux constructions, repère d’abord le support du pronom puis le groupe qui précède ou suit le verbe.',
  [
    q('Que présente cette construction dans l’exemple ?', '𓇋𓅱𓆑 𓁷𓂋 𓄔𓅓','Une action en cours','Un nom royal','Une possession','ḥr suivi de l’infinitif met ici l’accent sur le déroulement.'),
    q('Où est attaché le sujet dans jw=f ḥr sḏm ?', '', 'À jw','À ḥr','À sḏm','Le pronom précède le groupe ḥr sḏm.'),
    q('Quelle forme décrit ici un événement accompli ?', '', 'jw sḏm.n=f','jw=f ḥr sḏm','jw=f m pr','La construction avec .n et sujet suffixé présente ici l’événement comme accompli.'),
    order('Rends « elle est en train d’écouter ».', '',['jw=s','ḥr','sḏm'],'Le groupe introductif porte le sujet féminin, puis ḥr précède l’infinitif.')
  ]);

// Niveau 4. Les graphies ci-dessous sont des restitutions pédagogiques.
lesson('Le cartouche de Thoutmosis III', 7, 6,
  'Sur de nombreux scarabées, trois signes permettent de reconnaître le nom de couronnement de Thoutmosis III, Menkhéperrê. Voici une version normalisée de ce cartouche.',
  '@𓇳𓏠𓆣','mn-ḫpr-Rꜥ, Menkhéperrê.',
  'L’ordre graphique est disque solaire, plateau de jeu, scarabée. Identifie Rꜥ, mn et ḫpr. Le nom de Rê bénéficie de l’antéposition honorifique. Replace-le à la fin pour retrouver l’ordre de lecture.',
  'On peut comprendre ce nom comme « Durable est la manifestation de Rê ». La présence de ce nom ne suffit pas à dater un objet du règne du roi. Des scarabées postérieurs le portent aussi.',
  [
    q('Quel groupe ouvre la lecture de ce cartouche ?', '@𓇳𓏠𓆣','mn','Rꜥ','ḫpr','Le plateau est le premier élément lu, bien que le disque solaire soit écrit en tête.'),
    q('Pourquoi le disque est-il écrit le premier ?', '', 'Par déférence envers Rê','Pour marquer le pluriel','Parce que le texte est inversé','C’est un exemple d’antéposition honorifique.'),
    q('Que prouve à elle seule la présence de ce nom sur un scarabée ?', '', 'Que ce nom figure sur l’objet','Que le roi l’a porté','Que l’objet date de son règne','Le nom a continué à circuler sur des objets fabriqués après la mort du roi.'),
    order('Rétablis l’ordre de lecture, indépendamment de la disposition écrite.', '@𓇳𓏠𓆣',['mn','ḫpr','Rꜥ'],'On lit Menkhéperrê, le nom de couronnement de Thoutmosis III.')
  ]);
lesson('La formule d’offrande', 8, 7,
  'De nombreuses stèles funéraires s’ouvrent sur une formule conventionnelle. Elle associe la royauté, les divinités et le destinataire des offrandes.',
  '𓇓𓏏 𓊵 𓏙','ḥtp dj nsw, « une offrande que donne le roi ».',
  'Repère le jonc et le pain pour nsw, « roi », la natte portant le pain pour ḥtp, « offrande », et le pain conique pour dj, « donne ». Dans la graphie présentée, le roi est écrit avant l’offrande.',
  'La traduction proposée est conventionnelle. Le détail de la construction et l’interprétation du rôle du dieu varient selon les époques et les analyses. Commence par identifier le groupe entier.',
  [
    q('Quelle notion exprime la natte portant un pain ?', '𓊵','L’offrande','La royauté','La personne défunte','On retient ici ḥtp au sens d’« offrande ».'),
    q('À quel groupe reconnais-tu le roi dans cet exemple ?', '𓇓𓏏 𓊵 𓏙','𓇓𓏏','𓊵','𓏙','Le groupe du jonc et du petit pain renvoie au roi nsw.'),
    q('Quel élément exprime le don ?', '𓇓𓏏 𓊵 𓏙','dj','ḥtp','nsw','Le pain conique note ici une forme du verbe « donner ».'),
    order('Replace les éléments dans l’ordre usuel de translittération.', '𓇓𓏏 𓊵 𓏙',['ḥtp','dj','nsw'],'Le groupe royal est graphiquement en tête. La lecture traditionnelle le place à la fin.')
  ]);
lesson('Osiris et ses épithètes', 8, 2,
  'Après l’ouverture de la formule vient souvent le nom d’un dieu. Le groupe du trône et de l’œil permet ici de reconnaître Osiris.',
  '𓊨𓁹𓀭 𓊹𓉻','Wsjr nṯr ꜥꜣ, « Osiris, le grand dieu ».',
  'Le trône et l’œil forment une écriture conventionnelle du nom. Le dieu assis le classe comme divinité. On rencontre plusieurs translittérations du nom d’Osiris. Nous utilisons ici Wsjr.',
  'L’étendard nṯr est suivi de l’adjectif ꜥꜣ, « grand ». L’expression précise la qualité du dieu, sans changer de personnage. Une épithète peut aussi commencer par nb, « maître de », suivi d’un lieu.',
  [
    q('Quelle divinité reconnais-tu ?', '𓊨𓁹𓀭','Osiris','Rê','Horus','Le trône et l’œil forment ici le nom d’Osiris.'),
    q('Quel signe est un déterminatif dans ce nom ?', '𓊨𓁹𓀭','𓀭','𓁹','𓊨','Le dieu assis renseigne sur la nature divine du nom.'),
    q('Comment traduire nṯr ꜥꜣ après ce nom ?', '𓊹𓉻','Le grand dieu','Le dieu du roi','Le maître du ciel','L’adjectif ꜥꜣ suit le nom nṯr. Il s’agit d’une épithète.'),
    order('Dispose les groupes pour écrire « Osiris, le grand dieu ».', '',['𓊨𓁹𓀭','𓊹','𓉻'],'Le nom divin est suivi du nom commun puis de son adjectif.')
  ]);
lesson('Le pain et la bière', 7, 3,
  'La formule se poursuit souvent par le souhait que la divinité accorde une offrande invoquée. Lis les produits comme une liste.',
  '𓏙𓆑 𓉐𓏏𓊤 𓏐𓏊','dj=f prt-ḫrw t ḥnqt, « qu’il accorde une offrande invoquée de pain et de bière ».',
  'Le suffixe =f renvoie ici au dieu déjà nommé. Dans cette formule, dj=f exprime un souhait. Le groupe prt-ḫrw, littéralement « sortie de la voix », désigne une offrande suscitée par la récitation.',
  'Le pain t et la jarre de bière ḥnqt peuvent être suivis de viande, de volailles ou de tissus. La coordination « et » se déduit ici de l’énumération.',
  [
    q('Dans notre formule à Osiris, à qui renvoie la vipère ?', '𓏙𓆑','À Osiris','Au scribe bénéficiaire','Au pain','Le suffixe =f reprend le dieu que l’on vient d’invoquer.'),
    q('Quelle est ici la valeur de dj=f ?', '', 'Qu’il donne','Sa maison','Il a écouté','Dans cette séquence, la forme exprime un souhait.'),
    q('Que représentent les deux produits ?', '𓏐𓏊','Pain et bière','Lin et huile','Viande et volailles','La miche t est suivie de la jarre de bière ḥnqt.'),
    order('Reconstitue la séquence à partir du souhait.', '',['dj=f','prt-ḫrw','t','ḥnqt'],'Le souhait introduit l’offrande invoquée. La liste commence par le pain et la bière.')
  ]);
lesson('Le bénéficiaire de la stèle', 7, 0,
  'La formule précise à qui sont destinées les offrandes. La séquence n kꜣ n introduit fréquemment un titre et un nom.',
  '𓈖 𓂓 𓈖 𓏞𓀀','n kꜣ n sš, « pour le ka du scribe ».',
  'Le premier n est une préposition, « pour ». Les bras levés écrivent kꜣ, une composante de la personne. Le deuxième n relie le ka à son possesseur, comme dans le génitif indirect.',
  'Le matériel d’écriture indique ici le titre de scribe, sš, précisé par l’homme assis. Un nom propre peut suivre. Si la pierre est cassée à cet endroit, laisse le nom en lacune.',
  [
    q('Quelle fonction a le premier n ?', '𓈖 𓂓 𓈖 𓏞𓀀','Préposition de destination','Marque du passé','Marque du pluriel','Il introduit le bénéficiaire et se traduit ici par « pour ».'),
    q('Quelle relation exprime le deuxième n ?', '', 'Le lien entre le ka et le scribe','Un souhait','Une direction de lecture','Il marque ici le génitif indirect, « du scribe ».'),
    q('Le nom après le titre est détruit. Que transcrire ?', '', 'Une lacune indiquée','Le nom d’Osiris','Le nom du roi','Ni le dieu invoqué ni le roi ne suffisent à restituer l’identité du scribe.'),
    order('Après le premier n, reconstitue « le ka du scribe ».', '',['𓂓','𓈖','𓏞𓀀'],'Les bras levés kꜣ sont suivis du génitif n et du titre sš.')
  ]);
lesson('Déchiffrer une stèle', 10, 5,
  'Mets en relation les groupes des quatre leçons précédentes. Ce texte d’entraînement recompose une formule typique. Il ne reproduit pas une stèle particulière.',
  '𓇓𓏏𓊵𓏙 𓊨𓁹𓀭 𓊹𓉻|𓏙𓆑 𓉐𓏏𓊤 𓏐𓏊|𓈖𓂓𓈖 𓏞𓀀',
  'Observe d’abord les trois lignes et repère la divinité, les produits et le destinataire.',
  'ḥtp dj nsw Wsjr nṯr ꜥꜣ / dj=f prt-ḫrw t ḥnqt / n kꜣ n sš […]. Les barres signalent ici les changements de ligne. Les crochets indiquent que le nom manque dans cet exercice.',
  '« Une offrande que donne le roi à Osiris, le grand dieu, pour qu’il accorde une offrande invoquée de pain et de bière au ka du scribe […]. » Compare ensuite cette structure aux véritables stèles des ressources.',
  [
    q('Où s’achève le groupe qui nomme et qualifie le dieu ?', '𓇓𓏏𓊵𓏙 𓊨𓁹𓀭 𓊹𓉻','Après nṯr ꜥꜣ','Après nsw','Après dj','Le nom d’Osiris se prolonge par l’épithète « le grand dieu ».'),
    q('Quelle traduction rend le mieux cette ligne ?', '𓏙𓆑 𓉐𓏏𓊤 𓏐𓏊','Qu’il accorde une offrande de pain et de bière','Le roi a entendu le scribe','Sa maison est pleine de pain','Le souhait dj=f introduit l’offrande invoquée, suivie de la liste de produits.'),
    q('Quel fait peut-on établir sur le destinataire ?', '𓈖𓂓𓈖 𓏞𓀀','Il porte le titre de scribe','Son nom est Menkhéperrê','Il est le roi','Le matériel de scribe et la figure assise fournissent un titre, pas le nom disparu.'),
    order('Reconstitue la formule, de l’ouverture au bénéficiaire.', '',['ḥtp dj nsw','Wsjr nṯr ꜥꜣ','dj=f prt-ḫrw t ḥnqt','n kꜣ n sš […]'],'On reconnaît successivement le don royal, le dieu, la requête et le bénéficiaire.')
  ]);

